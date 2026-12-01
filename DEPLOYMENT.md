# Deployment & Security Guide (Vercel)

## Required Environment Variables in Vercel

Configure these in **Vercel Project → Settings → Environment Variables** (Production & Preview). Never commit real secret values to Git.

### 1. Admin Security (Server-Only — never prefix with `VITE_`)
| Variable | Purpose | Example Format |
|---|---|---|
| `ADMIN_PATH` | Unguessable secret URL path for the admin console (`/admin` always returns `404`). Must start with `/` and be at least 10 characters. | `/atelier-x9k4m2p8q7` |
| `ADMIN_EMAIL` | Authorized admin email checked on the server during login. | `owner@threadsofeeden.com` |
| `ADMIN_PASSWORD` *(or `ADMIN_PASSWORD_SHA256`)* | Admin password (or its 64-char lowercase SHA-256 hex digest) verified with constant-time comparison (`crypto.timingSafeEqual`). | Strong random passphrase |
| `ADMIN_SESSION_SECRET` | Random secret (32+ chars) used to HMAC-SHA256 sign `HttpOnly; SameSite=Strict; Secure` session cookies. | `openssl rand -hex 32` |

### 2. Supabase Database & Auth
| Variable | Purpose | Scope |
|---|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL (`https://<id>.supabase.co`) | Client + Server |
| `VITE_SUPABASE_ANON_KEY` | Supabase publishable/anon key | Client + Server |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret service role key for server-side admin mutations and order verification | **Server-Only** |

### 3. Payments (Razorpay)
| Variable | Purpose | Scope |
|---|---|---|
| `RAZORPAY_KEY_ID` | Razorpay API key ID | **Server-Only** |
| `RAZORPAY_KEY_SECRET` | Razorpay API secret used for HMAC signature verification | **Server-Only** |

## Security Architecture Summary
- `/admin` and `/internal-console-gate` always return `404 Not Found` at the server entry (`src/server.ts`).
- Only requests matching `process.env.ADMIN_PATH` are rewritten internally to the console with `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store`.
- All admin mutations (`/api/admin/store`) and session checks (`/api/admin/session`) enforce a valid HMAC-signed `HttpOnly; SameSite=Strict` cookie on the server (`401 Unauthorized` otherwise).
- Failed login attempts to `/api/admin/login` are rate-limited per IP (5 attempts per 15-minute window, followed by a 15-minute `429 Too Many Requests` lockout).
