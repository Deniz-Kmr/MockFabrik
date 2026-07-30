const fieldTypes = [
  { type: 'name', label: 'İsim', icon: 'Aa' },
  { type: 'email', label: 'E-posta', icon: '@' },
  { type: 'number', label: 'Sayı', icon: '#' },
  { type: 'date', label: 'Tarih', icon: '📅' },
  { type: 'city', label: 'Şehir', icon: '🏙' },
  { type: 'phone', label: 'Telefon', icon: '📞' },
  { type: 'sentence', label: 'Cümle', icon: '¶' },
  { type: 'boolean', label: 'Evet/Hayır', icon: '⊘' },
  { type: 'avatar', label: 'Avatar', icon: '👤' },
  { type: 'uuid', label: 'UUID', icon: '{}' },
]

export default function FieldTypeSelector({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {fieldTypes.map((ft) => (
        <button
          key={ft.type}
          onClick={() => onSelect?.(ft.type)}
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
