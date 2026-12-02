import { createFileRoute } from "@tanstack/react-router";
import { LoginPage } from "./login";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Create Account — Threads of Eden" },
      {
        name: "description",
        content:
          "Join Threads of Eden. Create an account for priority access to seasonal drops, order tracking, and faith-inspired apparel.",
      },
    ],
  }),
  component: () => <LoginPage initialTab="signup" />,
});
