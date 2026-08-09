import { useState } from 'react'

export default function ExportPanel({ content, language, filename }) {
  const [copied, setCopied] = useState(false)

  function handleCopy() {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function handleDownload() {
    const mimeMap = { json: 'application/json', csv: 'text/csv', sql: 'application/sql' }
    const blob = new Blob([content], { type: mimeMap[language] || 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }

  if (!content) {
    return (
      <div className="rounded-xl bg-panel border border-text-secondary/10 p-8 text-center">
        <p className="text-sm text-text-secondary font-mono">Veri yok.</p>
      </div>
    )
  }

  return (
    <div className="rounded-xl bg-panel border border-text-secondary/10 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-text-secondary/10 px-4 py-3">
        <span className="text-xs font-mono text-text-secondary uppercase">{language}</span>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary border border-text-secondary/20 hover:text-accent hover:border-accent/30 transition-colors cursor-pointer focus-accent"
          >
            {copied ? (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7.5l2.5 2.5L11 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Kopyalandı
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="4.5" y="4.5" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
                  <path d="M9.5 4.5V2.5a1 1 0 00-1-1h-6a1 1 0 00-1 1v6a1 1 0 001 1h2" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                Kopyala
              </>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium bg-accent/10 text-accent border border-accent/20 hover:bg-accent/20 transition-colors cursor-pointer focus-accent"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2v7.5M4 7l3 3 3-3M2.5 11.5h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {filename}
          </button>
        </div>
      </div>
      <div className="overflow-auto max-h-[500px]">
        <pre className="px-4 py-3 text-xs font-mono text-text-primary leading-relaxed whitespace-pre">{content}</pre>
      </div>
    </div>
  )
}
