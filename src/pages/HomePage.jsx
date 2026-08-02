import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'
import useSchemas from '../hooks/useSchemas'
import useProjects from '../hooks/useProjects'

const entryCards = [
  {
    title: 'Yeni Şema Oluştur',
    description: 'Blok tabanlı arayüzle alan ekle, sırala ve gerçekçi sahte veri üret.',
    to: '/builder',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M16 11v10M11 16h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    accent: true,
  },
  {
    title: 'Yeni Proje Oluştur',
    description: 'Birden fazla şemayı grupla, FK bağımlılıklarıyla tutarlı veri üret.',
    to: '/project-builder',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M10 12h12M10 16h12M10 20h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    accent: false,
  },
  {
    title: 'Şablon Galerisi',
    description: 'Hazır şema ve proje şablonlarıyla hızlıca başla.',
    to: '/templates',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="18" y="4" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
        <rect x="18" y="18" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    accent: false,
  },
]

export default function HomePage() {
  const { schemas } = useSchemas()
  const { projects } = useProjects()

  const recentSchemas = [...schemas]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 3)

  const recentProjects = [...projects]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 3)

  return (
    <div className="space-y-8">
      <section className="text-center pt-8">
        <h1 className="font-heading text-3xl font-bold text-text-primary">
          Mock<span className="text-accent">Fabrik</span>
        </h1>
        <p className="mt-3 text-sm text-text-secondary max-w-xl mx-auto">
          Şema tanımla, gerçekçi sahte veri üret, JSON/CSV/SQL olarak dışa aktar.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {entryCards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className={`group rounded-xl bg-panel p-5 glow-card focus-accent flex flex-col gap-4 ${card.accent ? 'ring-1 ring-accent/20' : ''}`}
          >
            <div className={`${card.accent ? 'text-accent' : 'text-accent-secondary'}`}>
              {card.icon}
            </div>
            <div>
              <h2 className="font-heading text-lg font-medium text-text-primary group-hover:text-accent transition-colors duration-200">
                {card.title}
              </h2>
              <p className="mt-1.5 text-sm text-text-secondary">{card.description}</p>
            </div>
          </Link>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-semibold text-text-primary">
            Kayıtlı Şemalar
          </h2>
          <Button variant="ghost" size="sm" to="/my-schemas">
            Tümünü Gör
          </Button>
        </div>

        {recentSchemas.length === 0 ? (
          <div className="rounded-xl border border-dashed border-text-secondary/20 bg-panel p-8 text-center">
            <p className="text-sm text-text-secondary">
              Henüz kayıtlı şema yok.{' '}
              <Link to="/builder" className="text-accent hover:underline">
                Yeni şema oluştur
              </Link>{' '}
              veya{' '}
              <Link to="/templates" className="text-accent hover:underline">
                şablonlardan başla
              </Link>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentSchemas.map((schema) => (
              <Link
                key={schema.id}
                to={`/builder?id=${schema.id}`}
                className="rounded-xl bg-panel p-5 glow-card focus-accent animate-card-in"
              >
                <h3 className="font-heading text-lg font-medium text-text-primary">{schema.name}</h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-text-secondary font-mono">
                  <span>{schema.fields.length} alan</span>
                  <span className="w-px h-3 bg-text-secondary/30" />
                  <span>{schema.recordCount} kayıt</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-semibold text-text-primary">
            Kayıtlı Projeler
          </h2>
          <Button variant="ghost" size="sm" to="/my-projects">
            Tümünü Gör
          </Button>
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-text-secondary/20 bg-panel p-8 text-center">
            <p className="text-sm text-text-secondary">
              Henüz kayıtlı proje yok.{' '}
              <Link to="/project-builder" className="text-accent hover:underline">
                Yeni proje oluştur
              </Link>{' '}
              veya{' '}
              <Link to="/templates" className="text-accent hover:underline">
                şablonlardan başla
              </Link>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                to={`/project-builder?id=${project.id}`}
                className="rounded-xl bg-panel p-5 glow-card focus-accent animate-card-in"
              >
                <h3 className="font-heading text-lg font-medium text-text-primary">{project.name}</h3>
                <div className="mt-3 flex items-center gap-4 text-xs text-text-secondary font-mono">
                  <span>{project.schemas.length} şema</span>
                  <span className="w-px h-3 bg-text-secondary/30" />
                  <span>
                    {project.schemas.reduce((sum, s) => sum + s.fields.length, 0)} alan
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
