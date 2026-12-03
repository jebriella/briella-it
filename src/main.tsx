import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const services = [
  'Software development',
  'Software architecture',
  'Product development',
  'Project management',
]

function App() {
  return (
    <main className="card">
      <div className="brand">
        <img src="/assets/briella-it.png" alt="Briella IT" width="1040" height="246" />
      </div>

      <div className="content">
        <section className="introduction" aria-labelledby="intro-heading">
          <p className="eyebrow">Independent freelance consultant</p>
          <h1 id="intro-heading">Hi, I’m Gabriella.</h1>
          <p>
            I help teams plan, design and build software – from the first architecture decisions to
            a product people actually use.
          </p>
        </section>

        <div className="expertise">
          <section aria-labelledby="services-heading">
            <h2 id="services-heading">What I do</h2>
            <ul className="services">
              {services.map((service) => (
                <li key={service}>
                  <img src="/assets/flower.png" alt="" width="48" height="48" />
                  {service}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="stack-heading">
            <h2 id="stack-heading">Main tech stack</h2>
            <ul className="stack">
              {['.NET', 'React', 'Python'].map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <footer className="contact">
        <p>
          <em>Have a project in mind?</em> I’d love to hear about it.
        </p>
        <a href="mailto:g@briella-it.se">
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3.5 6.5 12 13l8.5-6.5" />
          </svg>
          g@briella-it.se
        </a>
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
