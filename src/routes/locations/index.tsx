import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/locations/")({
  beforeLoad: () => {
    throw redirect({
      to: "/service-areas",
      replace: true,
      statusCode: 301,
    });
  },
});
