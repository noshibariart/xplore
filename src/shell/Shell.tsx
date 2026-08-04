import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { subApps } from '../apps/registry'

export function Shell() {
  const { pathname } = useLocation()
  const isHub = pathname === '/'

  return (
    <div className={`shell${isHub ? ' shell--hub' : ''}`}>
      <div className="shell__grain" aria-hidden />

      {!isHub && (
        <header className="shell__bar">
          <NavLink to="/" className="shell__home">
            xplore
          </NavLink>
          <nav className="shell__nav" aria-label="Subapps">
            {subApps.map((app) => (
              <NavLink
                key={app.id}
                to={app.path}
                className={({ isActive }) =>
                  `shell__link${isActive ? ' is-active' : ''}`
                }
                style={{ ['--accent' as string]: app.accent }}
              >
                {app.title}
              </NavLink>
            ))}
          </nav>
        </header>
      )}

      <main className="shell__main">
        <Outlet />
      </main>
    </div>
  )
}
