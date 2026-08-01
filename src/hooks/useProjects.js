import { useState, useCallback } from 'react'

let nextProjectId = 1

function createProjectId() {
  return `project-${nextProjectId++}`
}

function createSchemaId() {
  return `schema-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export default function useProjects() {
  const [projects, setProjects] = useState([])

  const createProject = useCallback((name) => {
    const project = {
      id: createProjectId(),
      name: name || 'Yeni Proje',
      schemas: [],
      generationOrder: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setProjects((prev) => [...prev, project])
    return project
  }, [])

  const updateProject = useCallback((projectId, updates) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, ...updates, updatedAt: new Date().toISOString() }
          : p
      )
    )
  }, [])

  const deleteProject = useCallback((projectId) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId))
  }, [])

  const addSchemaToProject = useCallback((projectId, schemaName) => {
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
  }, [])

  const updateSchema = useCallback((projectId, schemaId, updates) => {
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
  }, [])

  const deleteSchema = useCallback((projectId, schemaId) => {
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
  }, [])

  const updateGenerationOrder = useCallback((projectId, order) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, generationOrder: order, updatedAt: new Date().toISOString() }
          : p
      )
    )
  }, [])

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
