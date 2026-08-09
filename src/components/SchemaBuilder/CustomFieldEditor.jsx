import { useState } from 'react'
import { PRIMITIVE_TYPES, PRIMITIVE_TYPE_ICONS } from '../../interfaces'

export default function CustomFieldEditor({ onAdd }) {
  const [label, setLabel] = useState('')
  const [primitiveType, setPrimitiveType] = useState('string')

  const selectedPrimitive = PRIMITIVE_TYPES.find((pt) => pt.value === primitiveType)

  function handleAdd() {
    const trimmed = label.trim()
    if (!trimmed) return

    const field = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: trimmed,
      type: 'custom',
      isCustom: true,
      primitiveType,
      fillMode: 'smart',
      manualValues: [],
      ...selectedPrimitive?.defaultConfig,
    }

    onAdd(field)
    setLabel('')
    setPrimitiveType('string')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-xs font-mono text-text-secondary mb-1.5">Alan Adı</label>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ör. CompanyName, Position, IsCurrent"
          className="w-full bg-bg border border-text-secondary/20 rounded-lg px-3 py-2 text-sm font-mono text-text-primary outline-none focus:border-accent transition-colors placeholder:text-text-secondary/40"
        />
        <p className="mt-1 text-xs text-text-secondary/60">
          Bu ad, üretilen JSON/SQL'de anahtar olarak birebir kullanılır.
        </p>
      </div>

      <div>
        <label className="block text-xs font-mono text-text-secondary mb-1.5">Primitive Tip</label>
        <div className="grid grid-cols-3 gap-2">
          {PRIMITIVE_TYPES.map((pt) => (
            <button
              key={pt.value}
              onClick={() => setPrimitiveType(pt.value)}
              className={`flex items-center gap-2 rounded-lg p-2.5 text-left border transition-colors duration-200 cursor-pointer focus-accent ${
                primitiveType === pt.value
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-text-secondary/10 bg-bg text-text-secondary hover:border-accent/30 hover:text-text-primary'
              }`}
            >
              <span className="text-xs font-mono font-medium" dangerouslySetInnerHTML={{ __html: PRIMITIVE_TYPE_ICONS[pt.value] || '' }} />
              <span className="text-xs font-mono">{pt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleAdd}
        disabled={!label.trim()}
        className="w-full rounded-lg bg-accent/10 border border-accent/30 px-4 py-2.5 text-sm font-medium text-accent hover:bg-accent/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-accent"
      >
        Özel Alan Ekle
      </button>
    </div>
  )
}
