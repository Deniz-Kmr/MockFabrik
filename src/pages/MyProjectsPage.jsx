import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useProjects from '../hooks/useProjects'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

export default function MyProjectsPage() {
  const navigate = useNavigate()
  const { projects, deleteProject } = useProjects()
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleDelete() {
    if (deleteTarget) {
      deleteProject(deleteTarget)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary">Projelerim</h1>
          <p className="mt-1 text-sm text-text-secondary">{projects.length} kayıtlı proje</p>
        </div>
        <Button size="sm" to="/project-builder">+ Yeni Proje</Button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-text-secondary/20 bg-panel p-16 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
              <path d="M10 12h12M10 16h12M10 20h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-sm font-medium text-text-primary mb-1">Henüz kayıtlı proje yok</p>
          <p className="text-sm text-text-secondary mb-4">
            Birden fazla şemayı gruplayarak tutarlı veri üretmeye başla.
          </p>
          <Button size="sm" to="/project-builder">İlk Projeni Oluştur</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className="rounded-xl bg-panel p-5 glow-card animate-card-in"
              style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
            >
              <h3 className="font-heading text-lg font-medium text-text-primary">{project.name}</h3>
              <div className="mt-2 flex items-center gap-4 text-xs text-text-secondary font-mono">
                <span>{project.schemas.length} şema</span>
                <span className="w-px h-3 bg-text-secondary/30" />
                <span>
                  {project.schemas.reduce((sum, s) => sum + s.fields.length, 0)} alan
                </span>
              </div>
              <p className="mt-2 text-xs text-text-secondary">
                {new Date(project.updatedAt).toLocaleDateString('tr-TR')}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/project-builder?id=${project.id}`)}
                >
                  Düzenle
                </Button>
                <button
                  onClick={() => setDeleteTarget(project.id)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-400/10 transition-colors cursor-pointer focus-accent"
                >
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Projeyi Sil"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Bu proje ve içindeki tüm şemalar kalıcı olarak silinecek ve geri alınamaz. Devam etmek istiyor musunuz?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(null)}>
              İptal
            </Button>
            <button
              onClick={handleDelete}
              className="rounded-lg px-4 py-2 text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer focus-accent"
            >
              Projeyi Sil
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
