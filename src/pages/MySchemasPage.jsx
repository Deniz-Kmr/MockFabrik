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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Şemalarım</h1>
          <p className="mt-1 text-sm text-text-secondary">{schemas.length} kayıtlı şema</p>
        </div>
        <Button size="sm" to="/builder">+ Yeni Şema</Button>
      </div>

      {schemas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-text-secondary/30 p-12 text-center">
          <p className="text-sm text-text-secondary">
            Henüz kayıtlı şema yok.{' '}
            <button
              onClick={() => navigate('/builder')}
              className="text-accent hover:underline cursor-pointer"
            >
              Yeni şema oluştur
            </button>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {schemas.map((schema) => (
            <div
              key={schema.id}
              className="rounded-xl bg-panel p-5 border border-text-secondary/10 hover:border-text-secondary/25 transition-colors duration-200"
            >
              <h3 className="font-heading font-semibold text-text-primary">{schema.name}</h3>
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
        title="Şemayı Sil"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary">
            Bu şemayı kalıcı olarak silmek istediğinize emin misiniz?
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
