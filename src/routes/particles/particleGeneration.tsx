import Container from '#/components/Container/Container'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/particles/particleGeneration')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.1. Particle Generation`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/01-initial-structure">{`https://courses.joshwcomeau.com/wham/01-particles/01-initial-structure`}</a></p>
    </Container>
  )
}
