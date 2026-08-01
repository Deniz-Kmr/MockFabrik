import {
  DndContext,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  sortableKeyboardCoordinates,
  arrayMove,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableSchemaItem({ schema, index, referenceTargets }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: schema.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const refFields = schema.fields.filter((f) => f.type === 'reference' && f.refSchemaId)

  return (
    <div ref={setNodeRef} style={style} className="flex items-center gap-3 rounded-lg bg-panel p-3 glow-card">
      <div
        {...attributes}
        {...listeners}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent cursor-grab active:cursor-grabbing"
      >
        <span className="text-xs font-mono font-bold">{index + 1}</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-text-primary truncate">{schema.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs font-mono text-text-secondary">{schema.fields.length} alan</span>
          {refFields.length > 0 && (
            <>
              <span className="w-px h-3 bg-text-secondary/30" />
              <span className="text-xs font-mono text-accent-secondary">
                {refFields.map((f) => {
                  const target = referenceTargets[f.refSchemaId]
                  return target ?? '?'
                }).join(', ')} → FK
              </span>
            </>
          )}
        </div>
      </div>
      <div
        {...attributes}
        {...listeners}
        className="shrink-0 text-text-secondary/50 cursor-grab active:cursor-grabbing"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 4h10M3 8h10M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  )
}

export default function SchemaOrderList({ schemas, generationOrder, onOrderChange }) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const orderedSchemas = generationOrder
    .map((id) => schemas.find((s) => s.id === id))
    .filter(Boolean)

  const referenceTargets = {}
  for (const s of schemas) {
    referenceTargets[s.id] = s.name
  }

  function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = generationOrder.indexOf(active.id)
    const newIndex = generationOrder.indexOf(over.id)
    onOrderChange(arrayMove(generationOrder, oldIndex, newIndex))
  }

  if (orderedSchemas.length < 2) return null

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-medium text-text-secondary">Üretim Sırası</h3>
        <p className="text-xs text-text-secondary/60 mt-0.5">
          FK bağımlılığına göre sırayı sürükleyerek ayarlayın. Bağımsız şemalar önce gelmelidir.
        </p>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={generationOrder} strategy={verticalListSortingStrategy}>
          <div className="space-y-2">
            {orderedSchemas.map((schema, i) => (
              <SortableSchemaItem
                key={schema.id}
                schema={schema}
                index={i}
                referenceTargets={referenceTargets}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}
