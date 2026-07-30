import { FIELD_TYPES } from '../../interfaces'

export default function FieldTypeSelector({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {FIELD_TYPES.map((ft) => (
        <button
          key={ft.type}
          onClick={() => onSelect?.(ft)}
          className="flex items-center gap-2.5 rounded-lg bg-bg p-3 text-left border border-text-secondary/10 hover:border-accent hover:bg-accent/5 transition-colors duration-200 cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-panel text-sm font-mono text-accent-secondary">
            {ft.icon}
          </span>
          <span className="text-sm text-text-primary">{ft.label}</span>
        </button>
      ))}
    </div>
  )
}
