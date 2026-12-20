import Container from '#/components/Container/Container';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <Container>
      <h1>{`Whimsically Animated`}</h1>
      <p>{`Following along with the `}<a href="https://courses.joshwcomeau.com/wham">{`Whimsical Animation`}</a>{` course by Josh W. Comeau.`}</p>
      <ol>
        <li>
          {`Particles`}
          <ol>
            <li>
              <a href="/particles/particle-generation">{`Particle Generation`}</a>
            </li>
            <li>
              <a href="/particles/particle-cleanup">{`Particle Cleanup`}</a>
            </li>
            <li>
              <a href="/particles/starry-night">{`Starry Night`}</a>
            </li>
          </ol>
        </li>
      </ol>
    </Container>
  )
}
