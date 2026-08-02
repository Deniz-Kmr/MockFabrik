import { NavLink, Outlet } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/builder', label: 'Şema Oluşturucu' },
  { to: '/project-builder', label: 'Proje Oluşturucu' },
  { to: '/my-schemas', label: 'Şemalarım' },
  { to: '/my-projects', label: 'Projelerim' },
]

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg font-body text-text-primary">
      <header className="sticky top-0 z-40 border-b border-text-secondary/10 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <NavLink to="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white">
              M
            </div>
            <span className="font-heading text-lg font-bold text-text-primary">
              Mock<span className="text-accent">Fabrik</span>
            </span>
          </NavLink>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 focus-accent ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  )
}
