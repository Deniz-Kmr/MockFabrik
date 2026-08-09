import { toSQL } from '../../utils/exportFormatters'
import ExportPanel from './ExportPanel'

export default function SqlView({ records, fields, tableName }) {
  const content = toSQL(records, fields, tableName)
  return <ExportPanel content={content} language="sql" filename={`${tableName}.sql`} />
}
