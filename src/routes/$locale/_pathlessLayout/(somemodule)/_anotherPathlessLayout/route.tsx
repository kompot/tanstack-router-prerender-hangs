import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/$locale/_pathlessLayout/(somemodule)/_anotherPathlessLayout"
)({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      Hello "/$locale/_pathlessLayout/(somemodule)/_anotherPathlessLayout"!
      <Outlet />
    </div>
  );
}
