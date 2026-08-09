import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useSchemas from '../hooks/useSchemas'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

export default function MySchemasPage() {
  const navigate = useNavigate()
  const { schemas, deleteSchema } = useSchemas()
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleDelete() {
    if (deleteTarget) {
      deleteSchema(deleteTarget)
      setDeleteTarget(null)
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-text-primary">Şemalarım</h1>
          <p className="mt-1 text-sm text-text-secondary">{schemas.length} kayıtlı şema</p>
        </div>
        <Button size="sm" to="/builder">+ Yeni Şema</Button>
      </div>

      {schemas.length === 0 ? (
        <div className="rounded-xl border border-dashed border-text-secondary/20 bg-panel p-16 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="4" width="24" height="24" rx="4" stroke="currentColor" strokeWidth="2" />
              <path d="M16 11v10M11 16h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <p className="text-sm font-medium text-text-primary mb-1">Henüz kayıtlı şema yok</p>
          <p className="text-sm text-text-secondary mb-4">
            İlk şemanı oluşturarak sahte veri üretmeye başla.
          </p>
          <Button size="sm" to="/builder">İlk Şemanı Oluştur</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {schemas.map((schema, i) => (
            <div
              key={schema.id}
              className="rounded-xl bg-panel p-5 glow-card animate-card-in"
              style={{ animationDelay: `${Math.min(i * 50, 300)}ms` }}
            >
              <h3 className="font-heading text-lg font-medium text-text-primary">{schema.name}</h3>
              <div className="mt-2 flex items-center gap-4 text-xs text-text-secondary font-mono">
                <span>{schema.fields.length} alan</span>
                <span className="w-px h-3 bg-text-secondary/30" />
                <span>{schema.recordCount} kayıt</span>
              </div>
              <p className="mt-2 text-xs text-text-secondary">
                {new Date(schema.updatedAt).toLocaleDateString('tr-TR')}
              </p>
              <div className="mt-4 flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/builder?id=${schema.id}`)}
                >
                  Düzenle
                </Button>
                <button
                  onClick={() => setDeleteTarget(schema.id)}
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
        title="Şemayı Sil"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Bu şema kalıcı olarak silinecek ve geri alınamaz. Devam etmek istiyor musunuz?
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(null)}>
              İptal
            </Button>
            <button
              onClick={handleDelete}
              className="rounded-lg px-4 py-2 text-sm font-medium bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer focus-accent"
            >
              Şemayı Sil
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
