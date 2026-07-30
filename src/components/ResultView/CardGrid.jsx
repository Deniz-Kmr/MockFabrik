export default function CardGrid({ records, fields }) {
  if (!records || records.length === 0) return null

  const avatarField = fields.find((f) => f.type === 'avatar')
  const nameField = fields.find((f) => f.type === 'name')
  const otherLabels = fields
    .filter((f) => f !== avatarField && f !== nameField)
    .map((f) => f.label)

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {records.map((record, i) => (
        <div
          key={i}
          className="rounded-xl bg-panel border border-text-secondary/10 p-5 hover:border-text-secondary/25 transition-all duration-300 animate-card-in"
          style={{ animationDelay: `${Math.min(i * 50, 500)}ms` }}
        >
          {(avatarField || nameField) && (
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-text-secondary/10">
              {avatarField && (
                <img
                  src={record[avatarField.label]}
                  alt=""
                  className="h-10 w-10 rounded-full ring-2 ring-accent/20"
                />
              )}
              {nameField && (
                <p className="font-heading font-semibold text-text-primary truncate">
                  {record[nameField.label]}
                </p>
              )}
            </div>
          )}
          <div className="space-y-2">
            {otherLabels.map((label) => {
              const val = record[label]
              const isBool = typeof val === 'boolean'
              return (
                <div key={label} className="flex items-start justify-between gap-2">
                  <span className="text-xs text-text-secondary shrink-0">{label}</span>
                  <span className="text-sm font-mono text-text-primary text-right truncate max-w-[60%]">
                    {isBool ? (val ? 'Evet' : 'Hayır') : String(val ?? '')}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
