import { createFileRoute, redirect } from "@tanstack/react-router";

// Legacy product URLs from the former store now point visitors to the Shop.
export const Route = createFileRoute("/product/$handle")({
  beforeLoad: () => {
    throw redirect({ to: "/shop", statusCode: 301 });
  },
});
