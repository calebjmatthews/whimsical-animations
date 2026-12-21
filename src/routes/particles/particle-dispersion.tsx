import { createFileRoute } from '@tanstack/react-router';

import Container from '#/components/Container/Container';
import ParticleDispersion from '#/components/Particles/ParticleDispersion';

export const Route = createFileRoute('/particles/particle-dispersion')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.4. Particle Dispersion`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/04-dispersion">{`https://courses.joshwcomeau.com/wham/01-particles/04-dispersion`}</a></p>
      <p>{`In this lesson Josh Comeau asked us to attempt particles animating their position away from the center before looking at a potential solution. He applies randomized `}<code>{`top`}</code>{` and `}<code>{`left`}</code>{` values using an animation with a static `}<code>{`from { top: 50%; left: 50%; }`}</code>{` rule.`}</p>
      <p>{`This works great! But I also like my approach, which is basically the opposite. All particles share a static position, but use CSS variables to apply a `}<code>{`transform`}</code>{`, which is animated.`}</p>
      <div className='wrapper wrapper-dark'>
        <ParticleDispersion />
      </div>
    </Container>
  )
}
