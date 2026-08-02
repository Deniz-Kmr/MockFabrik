import Button from '../ui/Button'

export default function TemplateCard({ name, description, meta, onUse }) {
  return (
    <div className="rounded-xl bg-panel p-6 border border-text-secondary/10 hover:border-accent/30 transition-colors duration-200 flex flex-col gap-4">
      <div>
        <h3 className="font-heading text-lg font-semibold text-text-primary">{name}</h3>
        <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">{description}</p>
      </div>
      {meta && (
        <div className="flex flex-wrap gap-2">
          {meta.map((item, i) => (
            <span
              key={i}
              className="rounded-md bg-accent/5 px-2.5 py-1 text-xs font-mono text-accent-secondary"
            >
              {item}
            </span>
          ))}
        </div>
      )}
      <div className="mt-auto pt-2">
        <Button size="sm" onClick={onUse}>Kullan</Button>
      </div>
    </div>
  )
}
