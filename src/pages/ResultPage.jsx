import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import CardGrid from '../components/ResultView/CardGrid'
import JsonViewer from '../components/ResultView/JsonViewer'
import CsvView from '../components/ResultView/CsvView'
import SqlView from '../components/ResultView/SqlView'
import Button from '../components/ui/Button'

const tabs = [
  { key: 'cards', label: 'Kart Görünümü' },
  { key: 'json', label: 'JSON' },
  { key: 'csv', label: 'CSV' },
  { key: 'sql', label: 'SQL' },
]

export default function ResultPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('cards')

  const { schemaName, fields, records, recordCount } = location.state ?? {}

  if (!records || !fields) {
    return (
      <div className="text-center py-16">
        <p className="text-sm font-medium text-text-primary mb-1">Henüz üretilmiş veri yok</p>
        <p className="text-sm text-text-secondary mb-4">Önce bir şema oluşturup veri üretin.</p>
        <Button to="/builder">Şema Oluştur</Button>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-text-primary">{schemaName}</h1>
          <p className="mt-1 text-sm text-text-secondary">
            {records.length} kayıt &middot; {fields.length} alan
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/builder')}>
            Şemaya Dön
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-1 border-b border-text-secondary/10">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors duration-200 border-b-2 -mb-px cursor-pointer focus-accent ${
              activeTab === tab.key
                ? 'border-accent text-accent'
                : 'border-transparent text-text-secondary hover:text-text-primary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'cards' && <CardGrid records={records} fields={fields} />}
      {activeTab === 'json' && <JsonViewer records={records} />}
      {activeTab === 'csv' && <CsvView records={records} fields={fields} />}
      {activeTab === 'sql' && <SqlView records={records} fields={fields} tableName={schemaName || 'Data'} />}
    </div>
  )
}
