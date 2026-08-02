import { useCallback } from 'react'
import useLocalStorage from './useLocalStorage'

function createProjectId() {
  return `project-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function createSchemaId() {
  return `schema-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function useProjects() {
  const [projects, setProjects] = useLocalStorage('mockfabrik_projects', [])

  const createProject = useCallback(
    (data) => {
      const now = new Date().toISOString()
      const project = {
        id: data?.id || createProjectId(),
        name: data?.name || 'Yeni Proje',
        schemas: data?.schemas || [],
        generationOrder: data?.generationOrder || [],
        createdAt: now,
        updatedAt: now,
      }
      setProjects((prev) => [...prev, project])
      return project
    },
    [setProjects]
  )

  const updateProject = useCallback(
    (projectId, updates) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, ...updates, updatedAt: new Date().toISOString() }
            : p
        )
      )
    },
    [setProjects]
  )

  const deleteProject = useCallback(
    (projectId) => {
      setProjects((prev) => prev.filter((p) => p.id !== projectId))
    },
    [setProjects]
  )

  const addSchemaToProject = useCallback(
    (projectId, schemaName) => {
      const schema = {
        id: createSchemaId(),
        name: schemaName || 'Yeni Şema',
        fields: [],
        recordCount: 10,
      }
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== projectId) return p
          const schemas = [...p.schemas, schema]
          return {
            ...p,
            schemas,
            generationOrder: [...p.generationOrder, schema.id],
            updatedAt: new Date().toISOString(),
          }
        })
      )
      return schema
    },
    [setProjects]
  )

  const updateSchema = useCallback(
    (projectId, schemaId, updates) => {
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== projectId) return p
          return {
            ...p,
            schemas: p.schemas.map((s) =>
              s.id === schemaId ? { ...s, ...updates } : s
            ),
            updatedAt: new Date().toISOString(),
          }
        })
      )
    },
    [setProjects]
  )

  const deleteSchema = useCallback(
    (projectId, schemaId) => {
      setProjects((prev) =>
        prev.map((p) => {
          if (p.id !== projectId) return p
          return {
            ...p,
            schemas: p.schemas.filter((s) => s.id !== schemaId),
            generationOrder: p.generationOrder.filter((id) => id !== schemaId),
            updatedAt: new Date().toISOString(),
          }
        })
      )
    },
    [setProjects]
  )

  const updateGenerationOrder = useCallback(
    (projectId, order) => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === projectId
            ? { ...p, generationOrder: order, updatedAt: new Date().toISOString() }
            : p
        )
      )
    },
    [setProjects]
  )

  const getProject = useCallback(
    (projectId) => projects.find((p) => p.id === projectId) ?? null,
    [projects]
  )

  return {
    projects,
    createProject,
    updateProject,
    deleteProject,
    addSchemaToProject,
    updateSchema,
    deleteSchema,
    updateGenerationOrder,
    getProject,
  }
}
