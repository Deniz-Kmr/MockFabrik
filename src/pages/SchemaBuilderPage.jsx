import { useState, useEffect } from 'react'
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
import FieldBlock from '../components/SchemaBuilder/FieldBlock'
import FieldTypeSelector from '../components/SchemaBuilder/FieldTypeSelector'
import LivePreview from '../components/SchemaBuilder/LivePreview'
import { BulkFillModeToggle } from '../components/SchemaBuilder/FillModeToggle'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Slider from '../components/ui/Slider'
import useSchemas from '../hooks/useSchemas'
import { generateRecords } from '../utils/fakerGenerators'
import { matchField } from '../utils/smartFieldMatcher'

let nextFieldId = 1

function createField(fieldType) {
  const id = `field-${nextFieldId++}`
  return {
    id,
    label: fieldType.label,
    type: fieldType.type,
    manualValues: [],
    ...fieldType.defaultConfig,
  }
}

export default function SchemaBuilderPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const editId = searchParams.get('id')

  const { getSchema, addSchema, updateSchema } = useSchemas()

  const [fields, setFields] = useState([])
  const [recordCount, setRecordCount] = useState(10)
  const [isTypeSelectorOpen, setIsTypeSelectorOpen] = useState(false)
  const [schemaName, setSchemaName] = useState('Yeni Şema')
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (editId && !loaded) {
      const existing = getSchema(editId)
      if (existing) {
        setSchemaName(existing.name)
        setFields(existing.fields)
        setRecordCount(existing.recordCount)
      }
      setLoaded(true)
    }
  }, [editId, loaded, getSchema])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleAddField(fieldType) {
    setFields((prev) => [...prev, createField(fieldType)])
    setIsTypeSelectorOpen(false)
  }

  function handleAddCustomField(customField) {
    setFields((prev) => [...prev, customField])
    setIsTypeSelectorOpen(false)
  }

  function handleBulkFillModeChange(mode) {
    setFields((prev) =>
      prev.map((f) => (f.isCustom ? { ...f, fillMode: mode } : f))
    )
  }

  function handleDeleteField(fieldId) {
    setFields((prev) => prev.filter((f) => f.id !== fieldId))
  }

  function handleUpdateField(updatedField) {
    setFields((prev) =>
      prev.map((f) => (f.id === updatedField.id ? updatedField : f))
    )
  }

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    setFields((prev) => {
      const oldIndex = prev.findIndex((f) => f.id === active.id)
      const newIndex = prev.findIndex((f) => f.id === over.id)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  function handleSave() {
    if (fields.length === 0) return
    if (editId) {
      updateSchema(editId, { name: schemaName, fields, recordCount })
    } else {
      addSchema({ name: schemaName, fields, recordCount })
    }
    navigate('/my-schemas')
  }

  function handleGenerate() {
    if (fields.length === 0) return
    const data = generateRecords(fields, recordCount, matchField)
    navigate('/result', {
      state: {
        schemaName,
        fields,
        records: data,
        recordCount,
      },
    })
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <input
            type="text"
            value={schemaName}
            onChange={(e) => setSchemaName(e.target.value)}
            className="bg-transparent font-heading text-2xl sm:text-3xl font-bold text-text-primary outline-none border-b border-transparent hover:border-text-secondary/30 focus:border-accent transition-colors w-full"
          />
          <p className="mt-1 text-sm text-text-secondary">Alanları ekle, sırala ve önizle.</p>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Button variant="ghost" size="sm" onClick={() => setIsTypeSelectorOpen(true)}>
            + Alan Ekle
          </Button>
          <Button variant="ghost" size="sm" onClick={handleSave} disabled={fields.length === 0}>
            {editId ? 'Güncelle' : 'Kaydet'}
          </Button>
          <Button size="sm" onClick={handleGenerate} disabled={fields.length === 0}>
            Üret
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-4">
              <h2 className="text-sm font-medium text-text-secondary">Alanlar</h2>
              <BulkFillModeToggle fields={fields} onBulkChange={handleBulkFillModeChange} />
            </div>
            <span className="text-xs font-mono text-text-secondary">{fields.length} alan</span>
          </div>

          {fields.length === 0 ? (
            <div className="rounded-lg border border-dashed border-text-secondary/30 p-8 text-center">
              <p className="text-sm text-text-secondary">
                Henüz alan eklenmedi.{' '}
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
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={fields} strategy={verticalListSortingStrategy}>
                {fields.map((field) => (
                  <FieldBlock
                    key={field.id}
                    field={field}
                    onDelete={handleDeleteField}
                    onUpdate={handleUpdateField}
                    schemas={[]}
                    recordCount={recordCount}
                  />
                ))}
              </SortableContext>
            </DndContext>
          )}

          <div className="mt-4">
            <Slider
              label="Kayıt Sayısı"
              value={recordCount}
              onChange={setRecordCount}
              min={1}
              max={500}
              step={1}
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <LivePreview fields={fields} />
        </div>
      </div>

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
