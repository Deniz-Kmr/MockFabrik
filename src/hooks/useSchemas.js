import { useCallback } from 'react'
import useLocalStorage from './useLocalStorage'

function createId() {
  return `schema-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function useSchemas() {
  const [schemas, setSchemas] = useLocalStorage('mockfabrik_schemas', [])

  const addSchema = useCallback(
    (schema) => {
      const now = new Date().toISOString()
      const newSchema = {
        id: createId(),
        name: schema.name || 'Yeni Şema',
        projectId: schema.projectId || null,
        fields: schema.fields || [],
        recordCount: schema.recordCount || 10,
        createdAt: now,
        updatedAt: now,
      }
      setSchemas((prev) => [...prev, newSchema])
      return newSchema
    },
    [setSchemas]
  )

  const updateSchema = useCallback(
    (schemaId, updates) => {
      setSchemas((prev) =>
        prev.map((s) =>
          s.id === schemaId
            ? { ...s, ...updates, updatedAt: new Date().toISOString() }
            : s
        )
      )
    },
    [setSchemas]
  )

  const deleteSchema = useCallback(
    (schemaId) => {
      setSchemas((prev) => prev.filter((s) => s.id !== schemaId))
    },
    [setSchemas]
  )

  const getSchema = useCallback(
    (schemaId) => schemas.find((s) => s.id === schemaId) ?? null,
    [schemas]
  )

  return { schemas, addSchema, updateSchema, deleteSchema, getSchema }
}
