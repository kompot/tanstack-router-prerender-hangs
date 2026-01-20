import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/$locale/_pathlessLayout/(somemodule)/_anotherPathlessLayout/prefix-{$anything}")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/prefix-$anything"!</div>;
}
