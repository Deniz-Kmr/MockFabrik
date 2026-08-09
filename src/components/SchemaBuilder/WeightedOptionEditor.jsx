import { useState } from 'react'

export default function WeightedOptionEditor({ options, onChange }) {
  const [newValue, setNewValue] = useState('')

  function handleAdd() {
    const trimmed = newValue.trim()
    if (!trimmed) return
    if (options.some((o) => o.value === trimmed)) return
    onChange([...options, { value: trimmed, weight: null }])
    setNewValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  function handleRemove(index) {
    onChange(options.filter((_, i) => i !== index))
  }

  function handleValueChange(index, value) {
    const updated = options.map((o, i) => (i === index ? { ...o, value } : o))
    onChange(updated)
  }

  function handleWeightChange(index, raw) {
    const num = raw === '' ? null : Number(raw)
    const weight = num === null || isNaN(num) || num < 0 ? null : num
    const updated = options.map((o, i) => (i === index ? { ...o, weight } : o))
    onChange(updated)
  }

  const totalWeight = options.reduce((sum, o) => sum + (o.weight ?? 0), 0)
  const hasWeights = options.some((o) => o.weight != null && o.weight > 0)

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-text-secondary">Seçenekler</span>
        {hasWeights && totalWeight > 0 && (
          <span className="text-xs font-mono text-accent-secondary">
            Toplam: %{totalWeight}
          </span>
        )}
      </div>

      {options.map((opt, i) => (
        <div key={i} className="flex items-center gap-2">
          <input
            type="text"
            value={opt.value}
            onChange={(e) => handleValueChange(i, e.target.value)}
            className="flex-1 bg-bg border border-text-secondary/30 rounded px-2 py-1 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="Değer"
          />
          <input
            type="number"
            value={opt.weight ?? ''}
            onChange={(e) => handleWeightChange(i, e.target.value)}
            className="w-16 bg-bg border border-text-secondary/30 rounded px-2 py-1 text-xs font-mono text-text-primary outline-none focus:border-accent"
            placeholder="%"
            min="0"
          />
          <button
            onClick={() => handleRemove(i)}
            className="p-1 text-text-secondary hover:text-red-400 transition-colors cursor-pointer rounded focus-accent"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-bg border border-dashed border-text-secondary/30 rounded px-2 py-1 text-xs font-mono text-text-primary outline-none focus:border-accent"
          placeholder="Yeni seçenek ekle..."
        />
        <button
          onClick={handleAdd}
          className="px-2 py-1 text-xs font-mono text-accent hover:text-accent/80 transition-colors cursor-pointer rounded focus-accent"
        >
          + Ekle
        </button>
      </div>

      {!hasWeights && options.length > 0 && (
        <p className="text-xs text-text-secondary/60">
          Ağırlık girilmezse eşit olasılıkla seçilir.
        </p>
      )}
    </div>
  )
}
