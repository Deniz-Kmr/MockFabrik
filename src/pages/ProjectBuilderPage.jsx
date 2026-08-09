import { useState, useMemo, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
} from '@dnd-kit/sortable'
import ProjectForm from '../components/ProjectBuilder/ProjectForm'
import SchemaOrderList from '../components/ProjectBuilder/SchemaOrderList'
import FieldBlock from '../components/SchemaBuilder/FieldBlock'
import FieldTypeSelector from '../components/SchemaBuilder/FieldTypeSelector'
import LivePreview from '../components/SchemaBuilder/LivePreview'
import { BulkFillModeToggle } from '../components/SchemaBuilder/FillModeToggle'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Slider from '../components/ui/Slider'
import useProjects from '../hooks/useProjects'
import { validateGenerationOrder, generateProjectData } from '../utils/referenceResolver'
import { matchField } from '../utils/smartFieldMatcher'

let nextFieldId = 1

function createField(fieldType) {
  const id = `pf-${nextFieldId++}`
  return {
    id,
    label: fieldType.label,
    type: fieldType.type,
    manualValues: [],
    ...fieldType.defaultConfig,
  }
}

function createSchemaId() {
  return `schema-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function ProjectBuilderPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('id')

  const { getProject, createProject, updateProject } = useProjects()

  const [projectName, setProjectName] = useState('Yeni Proje')
  const [schemas, setSchemas] = useState([])
  const [generationOrder, setGenerationOrder] = useState([])
  const [activeSchemaId, setActiveSchemaId] = useState(null)
  const [isTypeSelectorOpen, setIsTypeSelectorOpen] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (editId && !loaded) {
      const existing = getProject(editId)
      if (existing) {
        setProjectName(existing.name)
        setSchemas(existing.schemas)
        setGenerationOrder(existing.generationOrder)
        setActiveSchemaId(existing.schemas[0]?.id ?? null)
      }
      setLoaded(true)
    }
  }, [editId, loaded, getProject])

  const activeSchema = schemas.find((s) => s.id === activeSchemaId) ?? null

  const warnings = useMemo(
    () => (schemas.length > 1 ? validateGenerationOrder(schemas, generationOrder) : []),
    [schemas, generationOrder]
  )

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleAddSchema(name) {
    const schema = {
      id: createSchemaId(),
      name,
      fields: [],
      recordCount: 10,
    }
    setSchemas((prev) => [...prev, schema])
    setGenerationOrder((prev) => [...prev, schema.id])
    setActiveSchemaId(schema.id)
  }

  function handleDeleteSchema(schemaId) {
    setSchemas((prev) => prev.filter((s) => s.id !== schemaId))
    setGenerationOrder((prev) => prev.filter((id) => id !== schemaId))
    if (activeSchemaId === schemaId) {
      setActiveSchemaId(schemas.find((s) => s.id !== schemaId)?.id ?? null)
    }
  }

  function handleUpdateSchemaName(schemaId, name) {
    setSchemas((prev) =>
      prev.map((s) => (s.id === schemaId ? { ...s, name } : s))
    )
  }

  function handleAddField(fieldType) {
    if (!activeSchemaId) return
    const field = createField(fieldType)
    setSchemas((prev) =>
      prev.map((s) =>
        s.id === activeSchemaId ? { ...s, fields: [...s.fields, field] } : s
      )
    )
    setIsTypeSelectorOpen(false)
  }

  function handleAddCustomField(customField) {
    if (!activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) =>
        s.id === activeSchemaId ? { ...s, fields: [...s.fields, customField] } : s
      )
    )
    setIsTypeSelectorOpen(false)
  }

  function handleBulkFillModeChange(mode) {
    if (!activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) =>
        s.id === activeSchemaId
          ? { ...s, fields: s.fields.map((f) => (f.isCustom ? { ...f, fillMode: mode } : f)) }
          : s
      )
    )
  }

  function handleDeleteField(fieldId) {
    if (!activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) =>
        s.id === activeSchemaId
          ? { ...s, fields: s.fields.filter((f) => f.id !== fieldId) }
          : s
      )
    )
  }

  function handleUpdateField(updatedField) {
    if (!activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) =>
        s.id === activeSchemaId
          ? { ...s, fields: s.fields.map((f) => (f.id === updatedField.id ? updatedField : f)) }
          : s
      )
    )
  }

  function handleFieldDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id || !activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) => {
        if (s.id !== activeSchemaId) return s
        const oldIndex = s.fields.findIndex((f) => f.id === active.id)
        const newIndex = s.fields.findIndex((f) => f.id === over.id)
        return { ...s, fields: arrayMove(s.fields, oldIndex, newIndex) }
      })
    )
  }

  function handleRecordCountChange(count) {
    if (!activeSchemaId) return
    setSchemas((prev) =>
      prev.map((s) => (s.id === activeSchemaId ? { ...s, recordCount: count } : s))
    )
  }

  function handleSave() {
    if (schemas.length === 0) return
    if (editId) {
      updateProject(editId, { name: projectName, schemas, generationOrder })
    } else {
      createProject({ name: projectName, schemas, generationOrder })
    }
    navigate('/my-projects')
  }

  function handleGenerate() {
    if (schemas.length === 0) return
    const hasFields = schemas.some((s) => s.fields.length > 0)
    if (!hasFields) return

    const { results, warnings: genWarnings } = generateProjectData(schemas, generationOrder, matchField)

    navigate('/project-result', {
      state: {
        projectName,
        schemas,
        generationOrder,
        results,
        warnings: genWarnings,
      },
    })
  }

  const otherSchemas = schemas.filter((s) => s.id !== activeSchemaId)

  return (
    <div className="space-y-8">
      <ProjectForm
        projectName={projectName}
        onNameChange={setProjectName}
        onAddSchema={handleAddSchema}
      />

      {schemas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-text-secondary/30 p-12 text-center">
          <p className="text-sm text-text-secondary">
            Henüz şema eklenmedi. Yukarıdaki formdan şema ekleyerek başlayın.
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {schemas.map((s) => (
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
                <span className="ml-2 text-xs font-mono opacity-60">{s.fields.length}</span>
              </button>
            ))}
          </div>

          {warnings.length > 0 && (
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

          {activeSchema && (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <input
                      type="text"
                      value={activeSchema.name}
                      onChange={(e) => handleUpdateSchemaName(activeSchemaId, e.target.value)}
                      className="bg-transparent font-heading text-lg font-semibold text-text-primary outline-none border-b border-transparent hover:border-text-secondary/30 focus:border-accent transition-colors w-full sm:w-auto"
                    />
                    <span className="text-xs font-mono text-text-secondary">{activeSchema.fields.length} alan</span>
                    <BulkFillModeToggle fields={activeSchema.fields} onBulkChange={handleBulkFillModeChange} />
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Button variant="ghost" size="sm" onClick={() => setIsTypeSelectorOpen(true)}>
                      + Alan Ekle
                    </Button>
                    <button
                      onClick={() => handleDeleteSchema(activeSchemaId)}
                      className="p-1.5 text-text-secondary hover:text-red-400 transition-colors cursor-pointer rounded focus-accent"
                      title="Şemayı sil"
                    >
                      <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
                        <path d="M2 3.5h10M5.5 3.5V2a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1.5M11 3.5l-.5 8a1 1 0 01-1 1h-5a1 1 0 01-1-1L3 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>

                {activeSchema.fields.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-text-secondary/30 p-8 text-center">
                    <p className="text-sm text-text-secondary">
                      Bu şemada henüz alan yok.{' '}
                      <button
                        onClick={() => setIsTypeSelectorOpen(true)}
                        className="text-accent hover:underline cursor-pointer rounded focus-accent"
                      >
                        Alan ekle
                      </button>
                    </p>
                  </div>
                ) : (
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleFieldDragEnd}
                  >
                    <SortableContext items={activeSchema.fields} strategy={verticalListSortingStrategy}>
                      <div className="space-y-3">
                        {activeSchema.fields.map((field) => (
                          <FieldBlock
                            key={field.id}
                            field={field}
                            onDelete={handleDeleteField}
                            onUpdate={handleUpdateField}
                            schemas={otherSchemas}
                            recordCount={activeSchema.recordCount}
                          />
                        ))}
                      </div>
                    </SortableContext>
                  </DndContext>
                )}

                <Slider
                  label="Kayıt Sayısı"
                  value={activeSchema.recordCount}
                  onChange={handleRecordCountChange}
                  min={1}
                  max={500}
                  step={1}
                />
              </div>

              <div className="lg:col-span-2 space-y-6">
                <LivePreview fields={activeSchema.fields} />
                <SchemaOrderList
                  schemas={schemas}
                  generationOrder={generationOrder}
                  onOrderChange={setGenerationOrder}
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-text-secondary/10">
            <Button variant="ghost" onClick={handleSave}>
              {editId ? 'Projeyi Güncelle' : 'Projeyi Kaydet'}
            </Button>
            <Button onClick={handleGenerate}>
              Tüm Şemaları Üret
            </Button>
          </div>
        </>
      )}

      <Modal
        isOpen={isTypeSelectorOpen}
        onClose={() => setIsTypeSelectorOpen(false)}
        title="Alan Tipi Seç"
      >
        <FieldTypeSelector onSelect={handleAddField} onAddCustomField={handleAddCustomField} />
      </Modal>
    </div>
  )
}
