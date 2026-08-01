import { faker } from '@faker-js/faker/locale/tr'
import { generateRecord } from './fakerGenerators'

export function validateGenerationOrder(schemas, generationOrder) {
  const warnings = []
  const generated = new Set()

  for (const schemaId of generationOrder) {
    const schema = schemas.find((s) => s.id === schemaId)
    if (!schema) {
      warnings.push({
        type: 'missing_schema',
        schemaId,
        message: `"${schemaId}" ID'li şema bulunamadı.`,
      })
      continue
    }

    for (const field of schema.fields) {
      if (field.type !== 'reference' || !field.refSchemaId) continue

      const refSchema = schemas.find((s) => s.id === field.refSchemaId)
      if (!refSchema) {
        warnings.push({
          type: 'missing_ref',
          schemaId: schema.id,
          schemaName: schema.name,
          fieldLabel: field.label,
          refSchemaId: field.refSchemaId,
          message: `"${schema.name}" şemasındaki "${field.label}" alanı var olmayan bir şemaya referans veriyor.`,
        })
        continue
      }

      if (!generated.has(field.refSchemaId)) {
        const isCyclic = schemas
          .find((s) => s.id === field.refSchemaId)
          ?.fields.some(
            (f) => f.type === 'reference' && f.refSchemaId === schema.id
          )

        warnings.push({
          type: isCyclic ? 'circular_ref' : 'order_error',
          schemaId: schema.id,
          schemaName: schema.name,
          fieldLabel: field.label,
          refSchemaId: field.refSchemaId,
          refSchemaName: refSchema.name,
          message: isCyclic
            ? `"${schema.name}" ve "${refSchema.name}" arasında döngüsel referans var. "${field.label}" alanı boş kalacak.`
            : `"${schema.name}" şemasındaki "${field.label}" alanı "${refSchema.name}" şemasına referans veriyor, ancak "${refSchema.name}" üretim sırasında daha önce gelmiyor. Bu alan boş kalacak.`,
        })
      }
    }

    generated.add(schemaId)
  }

  return warnings
}

export function generateProjectData(schemas, generationOrder, matchFieldFn) {
  const warnings = validateGenerationOrder(schemas, generationOrder)
  const idPool = {}
  const results = {}

  for (const schemaId of generationOrder) {
    const schema = schemas.find((s) => s.id === schemaId)
    if (!schema) continue

    const ids = []
    const records = []

    for (let i = 0; i < (schema.recordCount || 10); i++) {
      const id = faker.string.uuid()
      ids.push(id)

      const record = generateRecord(schema.fields, matchFieldFn)
      record._id = id

      for (const field of schema.fields) {
        if (field.type !== 'reference' || !field.refSchemaId) continue

        const pool = idPool[field.refSchemaId]
        if (pool && pool.length > 0) {
          record[field.label] = pool[Math.floor(Math.random() * pool.length)]
        } else {
          record[field.label] = null
        }
      }

      records.push(record)
    }

    idPool[schemaId] = ids
    results[schemaId] = records
  }

  return { results, warnings }
}
