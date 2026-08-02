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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Projelerim</h1>
          <p className="mt-1 text-sm text-text-secondary">{projects.length} kayıtlı proje</p>
        </div>
        <Button size="sm" to="/project-builder">+ Yeni Proje</Button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-text-secondary/30 p-12 text-center">
          <p className="text-sm text-text-secondary">
            Henüz kayıtlı proje yok.{' '}
            <button
              onClick={() => navigate('/project-builder')}
              className="text-accent hover:underline cursor-pointer"
            >
              Yeni proje oluştur
            </button>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl bg-panel p-5 border border-text-secondary/10 hover:border-text-secondary/25 transition-colors duration-200"
            >
              <h3 className="font-heading font-semibold text-text-primary">{project.name}</h3>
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
                  className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-400 hover:bg-red-400/10 transition-colors cursor-pointer"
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
            Bu projeyi kalıcı olarak silmek istediğinize emin misiniz?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(null)}>
              İptal
            </Button>
            <button
              onClick={handleDelete}
              className="rounded-lg px-4 py-2 text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              Sil
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
