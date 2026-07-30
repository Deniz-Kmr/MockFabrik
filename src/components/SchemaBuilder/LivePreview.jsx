const placeholderRows = [
  { İsim: 'Ayşe Demir', 'E-posta': 'ayse@example.com', Şehir: 'İstanbul' },
  { İsim: 'Mehmet Yılmaz', 'E-posta': 'mehmet@example.com', Şehir: 'Ankara' },
  { İsim: 'Zeynep Kara', 'E-posta': 'zeynep@example.com', Şehir: 'İzmir' },
]

export default function LivePreview() {
  return (
    <div className="rounded-xl bg-panel border border-text-secondary/10 overflow-hidden">
      <div className="flex items-center justify-between border-b border-text-secondary/10 px-4 py-3">
        <h3 className="text-sm font-heading font-semibold text-text-primary">Canlı Önizleme</h3>
        <span className="text-xs font-mono text-accent-secondary">3 kayıt</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-text-secondary/10">
              {Object.keys(placeholderRows[0]).map((key) => (
                <th key={key} className="px-4 py-2.5 text-left text-xs font-mono font-medium text-text-secondary">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {placeholderRows.map((row, i) => (
              <tr key={i} className="border-b border-text-secondary/5 last:border-0">
                {Object.values(row).map((val, j) => (
                  <td key={j} className="px-4 py-2.5 font-mono text-text-primary">
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
