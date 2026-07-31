import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { FIELD_TYPES } from '../../interfaces'
import WeightedOptionEditor from './WeightedOptionEditor'
import ReferenceFieldPicker from './ReferenceFieldPicker'

export default function FieldBlock({ field, onDelete, onUpdate, schemas }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editLabel, setEditLabel] = useState(field.label)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const fieldType = FIELD_TYPES.find((ft) => ft.type === field.type)

  function handleLabelSave() {
    const trimmed = editLabel.trim()
    if (trimmed && trimmed !== field.label) {
      onUpdate({ ...field, label: trimmed })
    } else {
      setEditLabel(field.label)
    }
    setIsEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleLabelSave()
    if (e.key === 'Escape') {
      setEditLabel(field.label)
      setIsEditing(false)
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group rounded-lg bg-panel p-4 glow-card"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            {...attributes}
            {...listeners}
            className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10 text-accent cursor-grab active:cursor-grabbing"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M3 8h10M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            {isEditing ? (
              <input
                type="text"
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)}
                onBlur={handleLabelSave}
                onKeyDown={handleKeyDown}
                autoFocus
                className="bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-sm text-text-primary font-medium outline-none focus:border-accent w-40"
              />
            ) : (
              <p
                className="text-sm font-medium text-text-primary cursor-pointer hover:text-accent transition-colors"
                onClick={() => setIsEditing(true)}
              >
                {field.label}
              </p>
            )}
            <p className="text-xs text-text-secondary font-mono">{fieldType?.label ?? field.type}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {field.type === 'number' && (
            <div className="flex items-center gap-2 mr-2">
              <input
                type="number"
                value={field.min ?? 0}
                onChange={(e) => onUpdate({ ...field, min: Number(e.target.value) })}
                className="w-16 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
                placeholder="Min"
              />
              <span className="text-xs text-text-secondary">-</span>
              <input
                type="number"
                value={field.max ?? 100}
                onChange={(e) => onUpdate({ ...field, max: Number(e.target.value) })}
                className="w-16 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
                placeholder="Max"
              />
            </div>
          )}
          <button
            onClick={() => onDelete(field.id)}
            className="p-1 text-text-secondary hover:text-red-400 transition-colors cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 3.5h10M5.5 3.5V2a.5.5 0 01.5-.5h2a.5.5 0 01.5.5v1.5M11 3.5l-.5 8a1 1 0 01-1 1h-5a1 1 0 01-1-1L3 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {field.type === 'enum' && (
        <WeightedOptionEditor
          options={field.options ?? []}
          onChange={(options) => onUpdate({ ...field, options })}
        />
      )}

      {field.type === 'reference' && (
        <ReferenceFieldPicker
          refSchemaId={field.refSchemaId}
          schemas={schemas}
          onChange={(refSchemaId) => onUpdate({ ...field, refSchemaId })}
        />
      )}
    </div>
  )
}
