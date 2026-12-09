import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/free-consultation")({
  beforeLoad: () => {
    throw redirect({ to: "/lets-talk", replace: true, statusCode: 301 });
  },
});
