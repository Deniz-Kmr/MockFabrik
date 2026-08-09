import { useState } from 'react'
import { FIELD_TYPES, FIELD_TYPE_ICONS } from '../../interfaces'
import CustomFieldEditor from './CustomFieldEditor'

const BASIC_TYPES = ['name', 'email', 'number', 'date', 'city', 'phone', 'sentence', 'boolean', 'avatar', 'uuid']

export default function FieldTypeSelector({ onSelect, onAddCustomField }) {
  const [tab, setTab] = useState('builtin')

  const basicTypes = FIELD_TYPES.filter((ft) => BASIC_TYPES.includes(ft.type))
  const advancedTypes = FIELD_TYPES.filter((ft) => !BASIC_TYPES.includes(ft.type))

  function renderButton(ft) {
    return (
      <button
        key={ft.type}
        onClick={() => onSelect?.(ft)}
        className="flex items-center gap-2.5 rounded-lg bg-bg p-3 text-left border border-text-secondary/10 hover:border-accent hover:bg-accent/5 transition-colors duration-200 cursor-pointer focus-accent"
      >
        <span
          className="flex h-8 w-8 items-center justify-center rounded-md bg-panel text-accent-secondary"
          dangerouslySetInnerHTML={{ __html: FIELD_TYPE_ICONS[ft.type] || '' }}
        />
        <span className="text-sm text-text-primary">{ft.label}</span>
      </button>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex border-b border-text-secondary/10">
        <button
          onClick={() => setTab('builtin')}
          className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer focus-accent ${
            tab === 'builtin'
              ? 'text-accent border-b-2 border-accent'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Hazır Tipler
        </button>
        <button
          onClick={() => setTab('custom')}
          className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
            tab === 'custom'
              ? 'text-accent border-b-2 border-accent'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Özel Alan
        </button>
      </div>

      {tab === 'builtin' ? (
        <>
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
        </>
      ) : (
        <CustomFieldEditor onAdd={onAddCustomField} />
      )}
    </div>
  )
}
