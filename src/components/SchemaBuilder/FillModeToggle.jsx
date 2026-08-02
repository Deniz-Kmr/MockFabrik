export function FillModeToggle({ fillMode, onChange }) {
  return (
    <div className="inline-flex rounded-md bg-bg border border-text-secondary/15 p-0.5">
      <button
        onClick={() => onChange('smart')}
        className={`px-2.5 py-1 text-xs font-mono rounded transition-colors duration-200 cursor-pointer focus-accent ${
          fillMode === 'smart'
            ? 'bg-accent-secondary/15 text-accent-secondary'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Akıllı
      </button>
      <button
        onClick={() => onChange('raw')}
        className={`px-2.5 py-1 text-xs font-mono rounded transition-colors duration-200 cursor-pointer focus-accent ${
          fillMode === 'raw'
            ? 'bg-accent/15 text-accent'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Ham
      </button>
      <button
        onClick={() => onChange('fixed')}
        className={`px-2.5 py-1 text-xs font-mono rounded transition-colors duration-200 cursor-pointer focus-accent ${
          fillMode === 'fixed'
            ? 'bg-purple-500/15 text-purple-400'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        Sabit
      </button>
    </div>
  )
}

export function BulkFillModeToggle({ fields, onBulkChange }) {
  const customFields = fields.filter((f) => f.isCustom)
  if (customFields.length === 0) return null

  const allSmart = customFields.every((f) => f.fillMode === 'smart')
  const allRaw = customFields.every((f) => f.fillMode === 'raw')

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-text-secondary">Tüm özel alanlar:</span>
      <div className="inline-flex rounded-md bg-bg border border-text-secondary/15 p-0.5">
        <button
          onClick={() => onBulkChange('smart')}
          className={`px-2.5 py-1 text-xs font-mono rounded transition-colors duration-200 cursor-pointer focus-accent ${
            allSmart
              ? 'bg-accent-secondary/15 text-accent-secondary'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Akıllı
        </button>
        <button
          onClick={() => onBulkChange('raw')}
          className={`px-2.5 py-1 text-xs font-mono rounded transition-colors duration-200 cursor-pointer focus-accent ${
            allRaw
              ? 'bg-accent/15 text-accent'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Ham
        </button>
      </div>
    </div>
  )
}
