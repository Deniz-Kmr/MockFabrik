import { useState } from 'react'
import FieldBlock from '../components/SchemaBuilder/FieldBlock'
import FieldTypeSelector from '../components/SchemaBuilder/FieldTypeSelector'
import LivePreview from '../components/SchemaBuilder/LivePreview'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'

const placeholderFields = [
  { id: '1', label: 'Ad Soyad', type: 'name' },
  { id: '2', label: 'E-posta', type: 'email' },
  { id: '3', label: 'Şehir', type: 'city' },
]

export default function SchemaBuilderPage() {
  const [isTypeSelectorOpen, setIsTypeSelectorOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-text-primary">Şema Oluşturucu</h1>
          <p className="mt-1 text-sm text-text-secondary">Alanları ekle, sırala ve önizle.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => setIsTypeSelectorOpen(true)}>
            + Alan Ekle
          </Button>
          <Button size="sm">Üret</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-sm font-medium text-text-secondary">Alanlar</h2>
            <span className="text-xs font-mono text-text-secondary">{placeholderFields.length} alan</span>
          </div>
          {placeholderFields.map((field) => (
            <FieldBlock key={field.id} label={field.label} type={field.type} />
          ))}
        </div>

        <div className="lg:col-span-2">
          <LivePreview />
        </div>
      </div>

      <Modal
        isOpen={isTypeSelectorOpen}
        onClose={() => setIsTypeSelectorOpen(false)}
        title="Alan Tipi Seç"
      >
        <FieldTypeSelector onSelect={() => setIsTypeSelectorOpen(false)} />
      </Modal>
    </div>
  )
}
