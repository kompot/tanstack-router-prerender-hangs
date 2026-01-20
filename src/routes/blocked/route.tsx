import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/blocked')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/blocked"!</div>
}
