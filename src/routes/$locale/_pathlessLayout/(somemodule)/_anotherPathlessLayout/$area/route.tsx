import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const sportAreaPathParams = z.object({
  area: z.enum(["football", "basketball", "tennis"]),
});

export const Route = createFileRoute(
  "/$locale/_pathlessLayout/(somemodule)/_anotherPathlessLayout/$area"
)({
  component: RouteComponent,
  params: {
    parse: (params) => {
      return sportAreaPathParams.parse(params);
    },
    stringify: (params) => {
      return {
        area: params.area,
      } as const;
    },
  },
});

function RouteComponent() {
  return <div>Hello "/$area"!</div>;
}
