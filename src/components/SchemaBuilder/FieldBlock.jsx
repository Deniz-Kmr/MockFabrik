import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { FIELD_TYPES, PRIMITIVE_TYPES } from '../../interfaces'
import WeightedOptionEditor from './WeightedOptionEditor'
import ReferenceFieldPicker from './ReferenceFieldPicker'
import { FillModeToggle } from './FillModeToggle'
import { matchField } from '../../utils/smartFieldMatcher'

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

  const fieldType = field.isCustom
    ? null
    : FIELD_TYPES.find((ft) => ft.type === field.type)

  const primitiveInfo = field.isCustom
    ? PRIMITIVE_TYPES.find((pt) => pt.value === field.primitiveType)
    : null

  const smartMatch = field.isCustom && field.fillMode === 'smart'
    ? matchField(field.label, field.primitiveType)
    : null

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

  function renderCustomConfig() {
    if (!field.isCustom) return null

    if (field.fillMode === 'fixed') {
      return (
        <div className="flex items-center gap-2 mr-2">
          <input
            type="text"
            value={field.fixedValue ?? ''}
            onChange={(e) => onUpdate({ ...field, fixedValue: e.target.value })}
            placeholder="Sabit değer girin"
            className="w-40 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-purple-400 placeholder:text-text-secondary/40"
          />
        </div>
      )
    }

    const pt = field.primitiveType
    if (pt === 'int' || pt === 'decimal') {
      return (
        <div className="flex items-center gap-2 mr-2">
          <input
            type="number"
            value={field.min ?? (pt === 'decimal' ? 0 : 0)}
            onChange={(e) => onUpdate({ ...field, min: Number(e.target.value) })}
            className="w-16 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="Min"
          />
          <span className="text-xs text-text-secondary">-</span>
          <input
            type="number"
            value={field.max ?? (pt === 'decimal' ? 10000 : 1000)}
            onChange={(e) => onUpdate({ ...field, max: Number(e.target.value) })}
            className="w-16 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="Max"
          />
        </div>
      )
    }

    if (pt === 'string') {
      return (
        <div className="flex items-center gap-2 mr-2">
          <span className="text-xs text-text-secondary">Uzunluk:</span>
          <input
            type="number"
            value={field.minLength ?? 1}
            onChange={(e) => onUpdate({ ...field, minLength: Number(e.target.value) })}
            className="w-14 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="Min"
          />
          <span className="text-xs text-text-secondary">-</span>
          <input
            type="number"
            value={field.maxLength ?? 50}
            onChange={(e) => onUpdate({ ...field, maxLength: Number(e.target.value) })}
            className="w-14 bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="Max"
          />
        </div>
      )
    }

    if (pt === 'DateTime') {
      return (
        <div className="flex items-center gap-2 mr-2">
          <input
            type="date"
            value={field.dateFrom ?? ''}
            onChange={(e) => onUpdate({ ...field, dateFrom: e.target.value })}
            className="bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
          />
          <span className="text-xs text-text-secondary">-</span>
          <input
            type="date"
            value={field.dateTo ?? ''}
            onChange={(e) => onUpdate({ ...field, dateTo: e.target.value })}
            className="bg-bg border border-text-secondary/30 rounded px-2 py-0.5 text-xs font-mono text-text-primary outline-none focus:border-accent"
          />
        </div>
      )
    }

    return null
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
            <div className="flex items-center gap-2">
              <p className="text-xs text-text-secondary font-mono">
                {field.isCustom
                  ? `Özel (${primitiveInfo?.label ?? field.primitiveType})`
                  : fieldType?.label ?? field.type}
              </p>
              {field.isCustom && smartMatch && !smartMatch.matched && field.fillMode === 'smart' && (
                <span className="text-xs text-yellow-500/80" title="Akıllı eşleşme bulunamadı, ham değer üretilecek">
                  (eşleşme yok)
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {!field.isCustom && field.type === 'number' && (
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
          {field.isCustom && renderCustomConfig()}
          {field.isCustom && (
            <FillModeToggle
              fillMode={field.fillMode ?? 'smart'}
              onChange={(mode) => onUpdate({ ...field, fillMode: mode })}
            />
          )}
          <button
            onClick={() => onDelete(field.id)}
            className="p-1 text-text-secondary hover:text-red-400 transition-colors cursor-pointer rounded focus-accent"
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
