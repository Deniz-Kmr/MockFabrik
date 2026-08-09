import { toCSV } from '../../utils/exportFormatters'
import ExportPanel from './ExportPanel'

export default function CsvView({ records, fields }) {
  const content = toCSV(records, fields)
  return <ExportPanel content={content} language="csv" filename="data.csv" />
}
