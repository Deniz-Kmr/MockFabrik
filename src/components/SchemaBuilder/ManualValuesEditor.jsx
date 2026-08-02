import { useState } from 'react'

export default function ManualValuesEditor({ manualValues = [], recordCount = 10, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const manualCount = manualValues.length
  const autoCount = Math.max(0, recordCount - manualCount)

  function handleAdd() {
    const trimmed = inputValue.trim()
    if (!trimmed) return
    onChange([...manualValues, trimmed])
    setInputValue('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleAdd()
    }
  }

  function handleRemove(index) {
    onChange(manualValues.filter((_, i) => i !== index))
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
            {manualCount} manuel + {autoCount} otomatik = {recordCount} kayıt
          </div>

          {manualValues.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {manualValues.map((val, i) => (
                <div
                  key={i}
                  className="flex items-center gap-1 bg-bg border border-text-secondary/20 rounded px-2 py-0.5 text-xs font-mono text-text-primary"
                >
                  <span className="text-text-secondary/50 mr-0.5">{i + 1}.</span>
                  <span className="max-w-[150px] truncate">{val}</span>
                  <button
                    onClick={() => handleRemove(i)}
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
              placeholder="Değer girin ve Enter'a basın"
              className="flex-1 bg-bg border border-text-secondary/30 rounded px-2 py-1 text-xs font-mono text-text-primary outline-none focus:border-accent placeholder:text-text-secondary/40"
            />
            <button
              onClick={handleAdd}
              disabled={!inputValue.trim()}
              className="px-2 py-1 text-xs font-mono text-accent hover:text-accent/80 transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed rounded focus-accent"
            >
              + Ekle
            </button>
          </div>

          {manualCount >= recordCount && (
            <p className="text-xs text-yellow-500/80">
              Manuel değer sayısı kayıt sayısına ulaştı — tüm kayıtlar manuel olacak.
            </p>
          )}
        </div>
      )}
    </div>
  )
}
