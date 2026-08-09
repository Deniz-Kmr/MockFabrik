import { useState, useEffect, useRef } from 'react'
import { generateRecords } from '../../utils/fakerGenerators'
import { matchField } from '../../utils/smartFieldMatcher'

const PREVIEW_COUNT = 3
const TYPE_SPEED = 18
const DEBOUNCE_MS = 400

function TypewriterCell({ text, onDone }) {
  const [displayed, setDisplayed] = useState('')
  const indexRef = useRef(0)

  useEffect(() => {
    setDisplayed('')
    indexRef.current = 0
    const str = String(text ?? '')
    if (!str) {
      onDone?.()
      return
    }

    const timer = setInterval(() => {
      indexRef.current++
      setDisplayed(str.slice(0, indexRef.current))
      if (indexRef.current >= str.length) {
        clearInterval(timer)
        onDone?.()
      }
    }, TYPE_SPEED)

    return () => clearInterval(timer)
  }, [text])

  return <>{displayed}<span className="animate-pulse text-accent">|</span></>
}

export default function LivePreview({ fields }) {
  const [rows, setRows] = useState([])
  const debounceRef = useRef(null)

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    if (!fields || fields.length === 0) {
      setRows([])
      return
    }

    debounceRef.current = setTimeout(() => {
      setRows(generateRecords(fields, PREVIEW_COUNT, matchField))
    }, DEBOUNCE_MS)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [fields])

  if (!fields || fields.length === 0) {
    return (
      <div className="rounded-xl bg-panel border border-text-secondary/10 p-8 text-center">
        <p className="text-sm text-text-secondary">Alan ekleyince önizleme burada görünecek.</p>
      </div>
    )
  }

  const headers = fields.map((f) => f.label)

  return (
    <div className="rounded-xl bg-panel border border-text-secondary/10 overflow-hidden">
      <div className="flex items-center justify-between border-b border-text-secondary/10 px-4 py-3">
        <h3 className="text-sm font-heading font-semibold text-text-primary">Canlı Önizleme</h3>
        <span className="text-xs font-mono text-accent-secondary">{rows.length} kayıt</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-text-secondary/10">
              {headers.map((h) => (
                <th key={h} className="px-4 py-2.5 text-left text-xs font-mono font-medium text-text-secondary whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-text-secondary/5 last:border-0">
                {headers.map((h) => {
                  const val = row[h]
                  const isAvatar = typeof val === 'string' && val.startsWith('http') && fields.find((f) => f.label === h)?.type === 'avatar'
                  const isBool = typeof val === 'boolean'

                  return (
                    <td key={h} className="px-4 py-2.5 font-mono text-text-primary whitespace-nowrap">
                      {isAvatar ? (
                        <img src={val} alt="" className="h-7 w-7 rounded-full" />
                      ) : (
                        <TypewriterCell text={isBool ? (val ? 'Evet' : 'Hayır') : String(val ?? '')} />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
