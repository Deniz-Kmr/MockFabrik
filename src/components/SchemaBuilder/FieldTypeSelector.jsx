import { FIELD_TYPES } from '../../interfaces'

const BASIC_TYPES = ['name', 'email', 'number', 'date', 'city', 'phone', 'sentence', 'boolean', 'avatar', 'uuid']

export default function FieldTypeSelector({ onSelect }) {
  const basicTypes = FIELD_TYPES.filter((ft) => BASIC_TYPES.includes(ft.type))
  const advancedTypes = FIELD_TYPES.filter((ft) => !BASIC_TYPES.includes(ft.type))

  function renderButton(ft) {
    return (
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
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h4 className="text-xs font-mono text-text-secondary mb-2">Temel</h4>
        <div className="grid grid-cols-2 gap-2">
          {basicTypes.map(renderButton)}
        </div>
      </div>
      {advancedTypes.length > 0 && (
        <div>
          <h4 className="text-xs font-mono text-text-secondary mb-2">Gelişmiş</h4>
          <div className="grid grid-cols-2 gap-2">
            {advancedTypes.map(renderButton)}
          </div>
        </div>
      )}
    </div>
  )
}
