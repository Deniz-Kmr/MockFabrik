import { useNavigate } from 'react-router-dom'
import TemplateCard from '../components/TemplateGallery/TemplateCard'
import useSchemas from '../hooks/useSchemas'
import useProjects from '../hooks/useProjects'
import { TEMPLATES, PROJECT_TEMPLATES } from '../interfaces'

function createFieldId() {
  return `f-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function createSchemaId() {
  return `schema-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function hydrateSchemaFields(fields) {
  return fields.map((f) => ({
    id: createFieldId(),
    ...f,
  }))
}

export default function TemplateGalleryPage() {
  const navigate = useNavigate()
  const { addSchema } = useSchemas()
  const { createProject } = useProjects()

  function handleUseSchemaTemplate(template) {
    const schema = addSchema({
      name: template.name,
      fields: hydrateSchemaFields(template.fields),
      recordCount: template.recordCount,
    })
    navigate(`/builder?id=${schema.id}`)
  }

  function handleUseProjectTemplate(template) {
    const nameToId = {}

    for (const schemaName of template.schemaNames) {
      nameToId[schemaName] = createSchemaId()
    }

    const schemas = template.schemaNames.map((schemaName) => {
      const def = template.schemas[schemaName]
      const fields = def.fields.map((f) => {
        const field = { id: createFieldId(), ...f }
        if (f.type === 'reference' && f.refSchemaName) {
          field.refSchemaId = nameToId[f.refSchemaName] || null
          delete field.refSchemaName
        }
        if (f.nullable !== undefined) {
          delete field.nullable
        }
        return field
      })
      return {
        id: nameToId[schemaName],
        name: schemaName,
        fields,
        recordCount: def.recordCount,
      }
    })

    const generationOrder = template.generationOrderNames.map((n) => nameToId[n])

    const project = createProject({
      name: template.name,
      schemas,
      generationOrder,
    })

    navigate(`/project-builder?id=${project.id}`)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold text-text-primary">Şablon Galerisi</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Hazır şema ve proje şablonlarıyla hızlıca başlayın.
        </p>
      </div>

      <section>
        <h2 className="font-heading text-xl font-semibold text-text-primary mb-4">
          Tekil Şema Şablonları
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEMPLATES.map((tpl) => (
            <TemplateCard
              key={tpl.id}
              name={tpl.name}
              description={tpl.description}
              meta={[`${tpl.fields.length} alan`, `${tpl.recordCount} kayıt`]}
              onUse={() => handleUseSchemaTemplate(tpl)}
            />
          ))}
        </div>
      </section>

      {PROJECT_TEMPLATES.length > 0 && (
        <section>
          <h2 className="font-heading text-xl font-semibold text-text-primary mb-4">
            Proje Şablonları
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {PROJECT_TEMPLATES.map((tpl) => (
              <TemplateCard
                key={tpl.id}
                name={tpl.name}
                description={tpl.description}
                meta={[
                  `${tpl.schemaNames.length} şema`,
                  ...tpl.schemaNames.slice(0, 4).map((n) => n),
                  tpl.schemaNames.length > 4 ? `+${tpl.schemaNames.length - 4} daha` : null,
                ].filter(Boolean)}
                onUse={() => handleUseProjectTemplate(tpl)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
