import { createFileRoute } from '@tanstack/react-router';

import Container from '#/components/Container/Container';
import ShimmerParticle from '#/components/Particles/ShimmerParticle';

export const Route = createFileRoute('/particles/shimmer-particle')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.2.2. Shimmer Particle`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/01.02-initial-exercises">{`https://courses.joshwcomeau.com/wham/01-particles/01.02-initial-exercises`}</a></p>
      <p>{`This exercise consisted of applying a shimmer effect to a button when hovered over. This implementation uses a particle element, but Josh Comeau showed another approach using a `}<code>{`:hover`}</code>{` CSS rule to apply an animation instead.`}</p>
      <div className='wrapper wrapper-dark'>
        <ShimmerParticle />
      </div>
    </Container>
  )
}