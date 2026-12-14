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
              <a href="/particles/particleGeneration">{`Particle Generation`}</a>
            </li>
          </ol>
        </li>
      </ol>
    </Container>
  )
}
