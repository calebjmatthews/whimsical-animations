import { createFileRoute } from '@tanstack/react-router';

import Container from '#/components/Container/Container';
import StarryNight from '#/components/Particles/StarryNight';

export const Route = createFileRoute('/particles/starry-night')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Container>
      <h1>{`1.2.1 Starry Night`}</h1>
      <p>Course link: <a href="https://courses.joshwcomeau.com/wham/01-particles/01.02-initial-exercises">{`https://courses.joshwcomeau.com/wham/01-particles/01.02-initial-exercises`}</a></p>
      <p>An exercise to fade in star particles randomly positioned across the viewport on button click. Background gradient transition is mine, for fun.</p>
      <div className='wrapper'>
        <StarryNight />
      </div>
    </Container>
  )
}
