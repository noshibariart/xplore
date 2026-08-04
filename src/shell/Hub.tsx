import { Link } from 'react-router-dom'
import { subApps } from '../apps/registry'

export function Hub() {
  return (
    <section className="hub">
      <header className="hub__hero">
        <p className="hub__brand">xplore</p>
        <h1 className="hub__headline">Elige una subapp</h1>
        <p className="hub__support">
          Un shell PWA con rutas independientes para cada herramienta.
        </p>
      </header>

      <nav className="hub__grid" aria-label="Subapps">
        {subApps.map((app, i) => (
          <Link
            key={app.id}
            to={app.path}
            className="hub__card"
            style={{
              ['--accent' as string]: app.accent,
              animationDelay: `${0.08 + i * 0.07}s`,
            }}
          >
            <span className="hub__card-title">{app.title}</span>
            <span className="hub__card-blurb">{app.blurb}</span>
            <span className="hub__card-go" aria-hidden>
              →
            </span>
          </Link>
        ))}
      </nav>
    </section>
  )
}
