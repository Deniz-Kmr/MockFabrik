import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import CardGrid from '../components/ResultView/CardGrid'
import Button from '../components/ui/Button'

export default function ProjectResultPage() {
  const location = useLocation()
  const navigate = useNavigate()

  const { projectName, schemas, generationOrder, results, warnings } = location.state ?? {}

  const [activeSchemaId, setActiveSchemaId] = useState(
    generationOrder?.[0] ?? null
  )

  if (!results || !schemas) {
    return (
      <div className="text-center py-16">
        <p className="text-sm font-medium text-text-primary mb-1">Henüz üretilmiş veri yok</p>
        <p className="text-sm text-text-secondary mb-4">Önce bir proje oluşturup veri üretin.</p>
        <Button to="/project-builder">Proje Oluştur</Button>
      </div>
    )
  }

  const orderedSchemas = generationOrder
    .map((id) => schemas.find((s) => s.id === id))
    .filter(Boolean)

  const activeSchema = schemas.find((s) => s.id === activeSchemaId)
  const activeRecords = results[activeSchemaId] ?? []

  const totalRecords = Object.values(results).reduce((sum, r) => sum + r.length, 0)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-text-primary">{projectName}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {schemas.length} şema &middot; {totalRecords} toplam kayıt
          </p>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/project-builder')}>
          Projeye Dön
        </Button>
      </div>

      {warnings && warnings.length > 0 && (
        <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 px-4 py-3">
          <div className="flex items-start gap-2">
            <span className="text-yellow-500 mt-0.5 shrink-0">⚠</span>
            <div className="space-y-1">
              <p className="text-xs font-medium text-yellow-300">Üretim Sırası Uyarısı</p>
              {warnings.map((w, i) => (
                <p key={i} className="text-xs text-yellow-200/80">{w.message}</p>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {orderedSchemas.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSchemaId(s.id)}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 cursor-pointer focus-accent ${
              s.id === activeSchemaId
                ? 'bg-accent/10 text-accent border border-accent/30'
                : 'bg-panel text-text-secondary border border-text-secondary/10 hover:text-text-primary hover:border-text-secondary/30'
            }`}
          >
            {s.name}
            <span className="ml-2 text-xs font-mono opacity-60">{(results[s.id] ?? []).length}</span>
          </button>
        ))}
      </div>

      {activeSchema && activeRecords.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-xl font-semibold text-text-primary">{activeSchema.name}</h2>
            <span className="text-xs font-mono text-text-secondary">{activeRecords.length} kayıt</span>
          </div>
          <CardGrid records={activeRecords} fields={activeSchema.fields} />
        </div>
      )}

      {activeSchema && activeRecords.length === 0 && (
        <div className="rounded-lg border border-dashed border-text-secondary/30 p-8 text-center">
          <p className="text-sm text-text-secondary">Bu şema için üretilmiş veri yok.</p>
        </div>
      )}
    </div>
  )
}
