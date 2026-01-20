import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/$locale/_pathlessLayout/(somemodule)/_anotherPathlessLayout/{$anything}-suffix")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/$anything-suffix"!</div>;
}
