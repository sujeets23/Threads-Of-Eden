import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { getNormalizedAdminPath } from "./lib/admin-auth.server";
import { handleAdminApiRequest } from "./lib/admin-api.server";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  const lastErr = consumeLastCapturedError();
  console.error(lastErr ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(lastErr ?? body), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

function notFoundResponse(): Response {
  return new Response("Not Found", {
    status: 404,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname.replace(/\/+$/, "") || "/";

      // 1. Always return 404 for predictable /admin and internal route paths
      if (
        pathname === "/admin" ||
        pathname.startsWith("/admin/") ||
        pathname === "/internal-console-gate" ||
        pathname.startsWith("/internal-console-gate/")
      ) {
        return notFoundResponse();
      }

      // 2. Server-side Admin API routes (/api/admin/*)
      if (pathname.startsWith("/api/admin/")) {
        return await handleAdminApiRequest(request);
      }

      // 3. Rewrite secret ADMIN_PATH to internal console route
      const secretAdminPath = getNormalizedAdminPath();
      let effectiveRequest = request;
      let isSecretAdminRequest = false;

      if (secretAdminPath && pathname === secretAdminPath) {
        isSecretAdminRequest = true;
        const rewrittenUrl = new URL(request.url);
        rewrittenUrl.pathname = "/internal-console-gate";
        effectiveRequest = new Request(rewrittenUrl.toString(), request);
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(effectiveRequest, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);

      if (isSecretAdminRequest) {
        const headers = new Headers(normalized.headers);
        headers.set("x-robots-tag", "noindex, nofollow");
        headers.set("cache-control", "no-store, no-cache, must-revalidate");
        return new Response(normalized.body, {
          status: normalized.status,
          statusText: normalized.statusText,
          headers,
        });
      }

      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(error), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
