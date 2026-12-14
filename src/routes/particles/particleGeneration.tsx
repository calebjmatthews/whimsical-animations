import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/particles/particleGeneration')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/particles/particleGeneration"!</div>
}
