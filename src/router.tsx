
import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();
  const secretAdminPath =
    typeof document !== "undefined" &&
    document.querySelector('meta[name="x-console-gate"]')
      ? window.location.pathname.replace(/\/+$/, "") || "/"
      : null;

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: secretAdminPath
      ? {
          input: ({ url }) => {
            const p = url.pathname.replace(/\/+$/, "") || "/";
            if (p === secretAdminPath) {
              url.pathname = "/internal-console-gate";
            }
            return url;
          },
          output: ({ url }) => {
            if (url.pathname === "/internal-console-gate") {
              url.pathname = secretAdminPath;
            }
            return url;
          },
        }
      : undefined,
  });

  return router;
};
