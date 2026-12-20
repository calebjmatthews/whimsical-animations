import { createFileRoute } from '@tanstack/react-router';

import Container from '#/components/Container/Container';
import ParticleGeneration from '#/components/Particles/ParticleGeneration';

export const Route = createFileRoute('/particles/particle-generation')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.0. Particle Generation`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/01-initial-structure">{`https://courses.joshwcomeau.com/wham/01-particles/01-initial-structure`}</a></p>
      <p>{`This lesson taught generation of simple fading particles in vanilla JavaScript, implemented here in mostly vanilla JavaScript.`}</p>
      <div className='wrapper wrapper-dark'>
        <ParticleGeneration />
      </div>
    </Container>
  )
}
