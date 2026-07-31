export default function ReferenceFieldPicker({ refSchemaId, schemas, onChange }) {
  const available = schemas ?? []

  return (
    <div className="mt-3">
      <label className="text-xs font-mono text-text-secondary block mb-1.5">
        Referans Şema
      </label>
      {available.length === 0 ? (
        <p className="text-xs text-text-secondary/60">
          Henüz başka şema yok. Referans bağlantısı proje içinde birden fazla şema olduğunda kullanılır.
        </p>
      ) : (
        <select
          value={refSchemaId ?? ''}
          onChange={(e) => onChange(e.target.value || null)}
          className="w-full bg-bg border border-text-secondary/30 rounded px-2 py-1.5 text-xs font-mono text-text-primary outline-none focus:border-accent appearance-none cursor-pointer"
        >
          <option value="">Şema seçin...</option>
          {available.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      )}
    </div>
  )
}
