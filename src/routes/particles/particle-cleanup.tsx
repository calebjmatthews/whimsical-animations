import { createFileRoute } from '@tanstack/react-router';

import Container from '#/components/Container/Container';
import ParticleCleanup from '#/components/Particles/ParticleCleanup';

export const Route = createFileRoute('/particles/particle-cleanup')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.1. Particle Cleanup`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/01.01-cleanup">{`https://courses.joshwcomeau.com/wham/01-particles/01.01-cleanup`}</a></p>
      <p>{`This lesson taught cleanup of previously created particle DOM nodes.`}</p>
      <div className='wrapper wrapper-dark'>
        <ParticleCleanup />
      </div>
    </Container>
  )
}
