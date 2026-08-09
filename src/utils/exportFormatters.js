function escapeCSV(val) {
  const str = String(val ?? '')
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`
  }
  return str
}

function fieldToSqlType(field) {
  if (field.isCustom) {
    const map = { string: 'TEXT', int: 'INTEGER', decimal: 'DECIMAL(18,2)', bool: 'BOOLEAN', DateTime: 'DATETIME', guid: 'VARCHAR(36)' }
    return map[field.primitiveType] || 'TEXT'
  }
  const typeMap = {
    name: 'TEXT', email: 'TEXT', number: 'INTEGER', date: 'DATE', city: 'TEXT',
    phone: 'TEXT', sentence: 'TEXT', boolean: 'BOOLEAN', avatar: 'TEXT', uuid: 'VARCHAR(36)',
    enum: 'TEXT', tcKimlikNo: 'VARCHAR(11)', vergiKimlikNo: 'VARCHAR(10)',
    turkishCompanyName: 'TEXT', turkishPhone: 'VARCHAR(20)', turkishAddress: 'TEXT',
    reference: 'INTEGER',
  }
  return typeMap[field.type] || 'TEXT'
}

function escapeSqlIdentifier(name) {
  return `"${name.replace(/"/g, '""')}"`
}

function sqlValue(val) {
  if (val === null || val === undefined) return 'NULL'
  if (typeof val === 'boolean') return val ? '1' : '0'
  if (typeof val === 'number') return String(val)
  return `'${String(val).replace(/'/g, "''")}'`
}

export function toJSON(records) {
  return JSON.stringify(records, null, 2)
}

export function toCSV(records, fields) {
  if (!records || records.length === 0 || !fields || fields.length === 0) return ''
  const headers = fields.map((f) => f.label)
  const headerLine = headers.map(escapeCSV).join(',')
  const rows = records.map((record) =>
    headers.map((h) => escapeCSV(record[h])).join(',')
  )
  return [headerLine, ...rows].join('\n')
}

export function toSQL(records, fields, tableName) {
  if (!records || records.length === 0 || !fields || fields.length === 0) return ''
  const safeName = escapeSqlIdentifier(tableName)
  const columns = fields.map((f) => `  ${escapeSqlIdentifier(f.label)} ${fieldToSqlType(f)}`)
  const createTable = `CREATE TABLE ${safeName} (\n  "Id" INTEGER PRIMARY KEY AUTOINCREMENT,\n${columns.join(',\n')}\n);\n`

  const colNames = fields.map((f) => escapeSqlIdentifier(f.label)).join(', ')
  const inserts = records.map((record) => {
    const vals = fields.map((f) => sqlValue(record[f.label])).join(', ')
    return `INSERT INTO ${safeName} (${colNames}) VALUES (${vals});`
  })

  return createTable + '\n' + inserts.join('\n') + '\n'
}

export function toProjectJSON(results, schemas, generationOrder) {
  const output = {}
  for (const schemaId of generationOrder) {
    const schema = schemas.find((s) => s.id === schemaId)
    if (!schema) continue
    output[schema.name] = results[schemaId] ?? []
  }
  return JSON.stringify(output, null, 2)
}

export function toProjectCSV(results, schemas, generationOrder) {
  const parts = []
  for (const schemaId of generationOrder) {
    const schema = schemas.find((s) => s.id === schemaId)
    if (!schema) continue
    const records = results[schemaId] ?? []
    if (records.length === 0) continue
    parts.push(`# ${schema.name}`)
    parts.push(toCSV(records, schema.fields))
    parts.push('')
  }
  return parts.join('\n')
}

export function toProjectSQL(results, schemas, generationOrder) {
  const createStatements = []
  const insertStatements = []

  for (const schemaId of generationOrder) {
    const schema = schemas.find((s) => s.id === schemaId)
    if (!schema) continue
    const records = results[schemaId] ?? []
    if (records.length === 0) continue

    const full = toSQL(records, schema.fields, schema.name)
    const parts = full.split('\n\n')
    createStatements.push(parts[0] || '')
    if (parts[1]) insertStatements.push(parts[1])
  }

  return createStatements.join('\n\n') + '\n\n' + insertStatements.join('\n\n') + '\n'
}
