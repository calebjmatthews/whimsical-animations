import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <section>
      <h1>{`Whimsical Animations`}</h1>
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
    </section>
  )
}
