import Container from '#/components/Container/Container';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <Container>
      <h1>{`Whimsically Animated`}</h1>
      <p>{`Following along with the `}<a href="https://courses.joshwcomeau.com/wham">{`Whimsical Animation`}</a>{` course by Josh W. Comeau.`}</p>
      <section className='link-section'>
        <h2>1. Particles</h2>
        <a href="/particles/particle-generation">{`1.0. Particle Generation`}</a>
        <a href="/particles/particle-cleanup">{`1.1. Particle Cleanup`}</a>
        <a href="/particles/starry-night">{`1.2.1. Starry Night`}</a>
        <a href="/particles/shimmer-particle">{`1.2.2. Shimmer Particle`}</a>
        <a href="/particles/particle-dispersion">{`1.4. Particle Dispersion`}</a>
      </section>
    </Container>
  )
}
