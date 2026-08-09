import { toJSON } from '../../utils/exportFormatters'
import ExportPanel from './ExportPanel'

export default function JsonViewer({ records }) {
  const content = toJSON(records)
  return <ExportPanel content={content} language="json" filename="data.json" />
}
