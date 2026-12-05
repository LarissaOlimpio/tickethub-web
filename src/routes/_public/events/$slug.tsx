import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/_public/events/$slug")({
  component: () => <div>Hello "/_public/events/$slug"!</div>,
});
