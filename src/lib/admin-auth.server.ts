import crypto from "crypto";
import fs from "fs";
import path from "path";

const SESSION_COOKIE_NAME = "toe_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 2; // 2 hours
const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

interface RateLimitEntry {
  attempts: number;
  firstAttemptAt: number;
  lockedUntil: number | null;
}

const failedLoginStore = new Map<string, RateLimitEntry>();

function readDotEnvFiles(): Record<string, string> {
  const vars: Record<string, string> = {};
  try {
    const cwd = process.cwd();
    for (const filename of [".env", ".env.local"]) {
      const filePath = path.join(cwd, filename);
      if (!fs.existsSync(filePath)) continue;
      const content = fs.readFileSync(filePath, "utf8");
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        vars[key] = val;
      }
    }
  } catch {
    // Ignore filesystem errors in restricted runtimes
  }
  return vars;
}

function getServerEnv(name: string): string {
  const direct = (process.env[name] || "").trim();
  if (direct) return direct;
  const dotEnv = readDotEnvFiles();
  for (const [k, v] of Object.entries(dotEnv)) {
    if (!process.env[k] && v) {
      process.env[k] = v;
    }
  }
  return (dotEnv[name] || "").trim();
}

export function getNormalizedAdminPath(): string | null {
  const raw = getServerEnv("ADMIN_PATH");
  if (!raw) return null;
  const normalized = raw.startsWith("/") ? raw.replace(/\/+$/, "") : `/${raw.replace(/\/+$/, "")}`;
  // Never allow predictable /admin or root paths
  if (normalized === "/" || normalized === "/admin" || normalized.length < 10) {
    return null;
  }
  return normalized;
}

function getSessionSecret(): string | null {
  const secret = getServerEnv("ADMIN_SESSION_SECRET");
  if (!secret || secret.length < 16) return null;
  return secret;
}

function timingSafeEqualString(a: string, b: string): boolean {
  const aHash = crypto.createHash("sha256").update(a).digest();
  const bHash = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(aHash, bHash);
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const expectedEmail = getServerEnv("ADMIN_EMAIL").toLowerCase();
  const expectedPassword = getServerEnv("ADMIN_PASSWORD");
  const expectedPasswordSha256 = getServerEnv("ADMIN_PASSWORD_SHA256").toLowerCase();

  if (!expectedEmail || (!expectedPassword && !expectedPasswordSha256)) {
    return false;
  }

  const cleanEmail = email.trim().toLowerCase();
  const emailOk = timingSafeEqualString(cleanEmail, expectedEmail);

  let passwordOk = false;
  if (expectedPasswordSha256) {
    const incomingHash = crypto.createHash("sha256").update(password).digest("hex");
    passwordOk = timingSafeEqualString(incomingHash, expectedPasswordSha256);
  } else {
    passwordOk = timingSafeEqualString(password, expectedPassword);
  }

  return emailOk && passwordOk;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const entry = failedLoginStore.get(ip);
  if (!entry) return { allowed: true };

  if (entry.lockedUntil && entry.lockedUntil > now) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.lockedUntil - now) / 1000),
    };
  }

  if (now - entry.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    failedLoginStore.delete(ip);
    return { allowed: true };
  }

  return { allowed: true };
}

export function recordFailedLogin(ip: string): { locked: boolean; retryAfterSeconds?: number; remainingAttempts: number } {
  const now = Date.now();
  const existing = failedLoginStore.get(ip);

  if (!existing || now - existing.firstAttemptAt > LOCKOUT_WINDOW_MS) {
    failedLoginStore.set(ip, { attempts: 1, firstAttemptAt: now, lockedUntil: null });
    return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - 1 };
  }

  const nextAttempts = existing.attempts + 1;
  if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
    const lockedUntil = now + LOCKOUT_WINDOW_MS;
    failedLoginStore.set(ip, {
      attempts: nextAttempts,
      firstAttemptAt: existing.firstAttemptAt,
      lockedUntil,
    });
    return {
      locked: true,
      retryAfterSeconds: Math.ceil(LOCKOUT_WINDOW_MS / 1000),
      remainingAttempts: 0,
    };
  }

  failedLoginStore.set(ip, {
    attempts: nextAttempts,
    firstAttemptAt: existing.firstAttemptAt,
    lockedUntil: null,
  });
  return { locked: false, remainingAttempts: MAX_FAILED_ATTEMPTS - nextAttempts };
}

export function clearFailedLogins(ip: string): void {
  failedLoginStore.delete(ip);
}

function signPayload(encodedPayload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(encodedPayload).digest("base64url");
}

function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get("x-forwarded-proto");
  if (proto) return proto.includes("https");
  return request.url.startsWith("https://") || process.env.NODE_ENV === "production";
}

export function createAdminSessionCookie(email: string, request: Request): string | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    sub: email.trim().toLowerCase(),
    role: "admin",
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = signPayload(encodedPayload, secret);
  const token = `${encodedPayload}.${signature}`;

  const secureFlag = isHttpsRequest(request) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`;
}

export function clearAdminSessionCookie(request: Request): string {
  const secureFlag = isHttpsRequest(request) ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secureFlag}`;
}

function parseCookies(cookieHeader: string | null): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) result[key] = val;
  }
  return result;
}

export function verifyAdminSessionFromRequest(
  request: Request,
): { authenticated: true; email: string; expiresAt: number } | { authenticated: false } {
  const secret = getSessionSecret();
  if (!secret) return { authenticated: false };

  const cookies = parseCookies(request.headers.get("cookie"));
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) return { authenticated: false };

  const dotIdx = token.indexOf(".");
  if (dotIdx <= 0) return { authenticated: false };

  const encodedPayload = token.slice(0, dotIdx);
  const signature = token.slice(dotIdx + 1);
  const expectedSig = signPayload(encodedPayload, secret);

  if (!timingSafeEqualString(signature, expectedSig)) {
    return { authenticated: false };
  }

  try {
    const parsed = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8")) as {
      sub?: unknown;
      role?: unknown;
      exp?: unknown;
    };
    const nowSec = Math.floor(Date.now() / 1000);
    if (
      parsed.role !== "admin" ||
      typeof parsed.sub !== "string" ||
      typeof parsed.exp !== "number" ||
      parsed.exp <= nowSec
    ) {
      return { authenticated: false };
    }
    return { authenticated: true, email: parsed.sub, expiresAt: parsed.exp };
  } catch {
    return { authenticated: false };
  }
}
