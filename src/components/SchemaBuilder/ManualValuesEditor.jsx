import { useState, useMemo } from 'react'

function groupValues(values) {
  const groups = []
  for (const val of values) {
    const last = groups[groups.length - 1]
    if (last && last.value === val) {
      last.count++
    } else {
      groups.push({ value: val, count: 1 })
    }
  }
  return groups
}

function expandGroups(groups) {
  const result = []
  for (const g of groups) {
    for (let i = 0; i < g.count; i++) result.push(g.value)
  }
  return result
}

export default function ManualValuesEditor({ manualValues = [], recordCount = 10, onChange, applyToAll = false, onApplyToAllChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [inputCount, setInputCount] = useState(1)

  const groups = useMemo(() => groupValues(manualValues), [manualValues])
  const manualCount = manualValues.length
  const effectiveManual = applyToAll && manualCount > 0 ? recordCount : manualCount
  const autoCount = Math.max(0, recordCount - effectiveManual)

  function handleAdd() {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    const count = Math.max(1, inputCount)
    const newValues = [...manualValues]
    for (let i = 0; i < count; i++) newValues.push(trimmed)
    onChange(newValues)
    setInputValue('')
    setInputCount(1)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  function handleRemoveGroup(groupIndex) {
    const updated = [...groups]
    updated.splice(groupIndex, 1)
    onChange(expandGroups(updated))
  }

  function handleGroupCountChange(groupIndex, newCount) {
    const clamped = Math.max(1, Math.min(newCount, 9999))
    const updated = groups.map((g, i) => i === groupIndex ? { ...g, count: clamped } : g)
    onChange(expandGroups(updated))
  }

  return (
    <div className="mt-3">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer rounded focus-accent"
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className={`transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`}
        >
          <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Manuel Değerler
        {manualCount > 0 && (
          <span className="font-mono text-accent-secondary">({manualCount})</span>
        )}
      </button>

      {isOpen && (
        <div className="mt-2 space-y-2">
          <div className="text-xs font-mono text-text-secondary bg-bg rounded px-2 py-1 inline-block">
            {applyToAll && manualCount > 0
              ? `${recordCount} kayıt · tümü manuel`
              : `${manualCount} manuel + ${autoCount} otomatik = ${recordCount} kayıt`}
          </div>

          {manualCount > 0 && (
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={applyToAll}
                onChange={(e) => onApplyToAllChange(e.target.checked)}
                className="accent-accent cursor-pointer"
              />
              <span className="text-xs text-text-secondary">Tümüne uygula</span>
            </label>
          )}

          {groups.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {groups.map((g, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1 bg-bg border border-text-secondary/20 rounded px-2 py-0.5 text-xs font-mono text-text-primary"
                >
                  <span className="max-w-[150px] truncate">{g.value}</span>
                  <span className="text-text-secondary/50">×</span>
                  <input
                    type="number"
                    value={g.count}
                    onChange={(e) => handleGroupCountChange(i, Number(e.target.value))}
                    className="w-8 bg-transparent text-center text-xs font-mono text-accent-secondary outline-none border-b border-text-secondary/20 focus:border-accent"
                    min={1}
                  />
                  <button
                    onClick={() => handleRemoveGroup(i)}
                    className="text-text-secondary hover:text-red-400 transition-colors cursor-pointer ml-0.5 rounded focus-accent"
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Değer girin"
              className="flex-1 bg-bg border border-text-secondary/30 rounded px-2 py-1 text-xs font-mono text-text-primary outline-none focus:border-accent placeholder:text-text-secondary/40"
            />
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-secondary/50">×</span>
              <input
                type="number"
                value={inputCount}
                onChange={(e) => setInputCount(Number(e.target.value))}
                className="w-10 bg-bg border border-text-secondary/30 rounded px-1 py-1 text-xs font-mono text-text-primary text-center outline-none focus:border-accent"
                min={1}
              />
            </div>
            <button
              onClick={handleAdd}
              disabled={!inputValue.trim()}
              className="px-2 py-1 text-xs font-mono text-accent hover:text-accent/80 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed rounded focus-accent"
            >
              + Ekle
            </button>
          </div>

          {manualCount >= recordCount && !applyToAll && (
            <p className="text-xs text-yellow-500/80">
              Manuel değer sayısı kayıt sayısına ulaştı — tüm kayıtlar manuel olacak.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
