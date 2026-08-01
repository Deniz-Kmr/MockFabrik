import { useState } from 'react'
import Button from '../ui/Button'

export default function ProjectForm({ projectName, onNameChange, onAddSchema }) {
  const [newSchemaName, setNewSchemaName] = useState('')

  function handleAddSchema(e) {
    e.preventDefault()
    const name = newSchemaName.trim() || 'Yeni Şema'
    onAddSchema(name)
    setNewSchemaName('')
  }

  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          value={projectName}
          onChange={(e) => onNameChange(e.target.value)}
          className="bg-transparent font-heading text-2xl font-bold text-text-primary outline-none border-b border-transparent hover:border-text-secondary/30 focus:border-accent transition-colors w-full"
          placeholder="Proje Adı"
        />
        <p className="mt-1 text-sm text-text-secondary">
          Birden fazla şemayı gruplayın ve FK bağımlılıklarıyla veri üretin.
        </p>
      </div>

      <form onSubmit={handleAddSchema} className="flex items-center gap-2">
        <input
          type="text"
          value={newSchemaName}
          onChange={(e) => setNewSchemaName(e.target.value)}
          placeholder="Şema adı..."
          className="flex-1 bg-bg border border-text-secondary/30 rounded-lg px-3 py-2 text-sm text-text-primary outline-none focus:border-accent transition-colors"
        />
        <Button type="submit" size="sm">
          + Şema Ekle
        </Button>
      </form>
    </div>
  )
}
