import type { Copy } from './content'

export function Projects({ t }: { t: Copy }) {
  return (
    <section id="projects" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label mb-4">{t.projects.label}</p>
            <h2 className="section-title">{t.projects.title}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-ink-muted">{t.projects.description}</p>
        </div>

        <div className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] md:grid-cols-2">
          {t.projects.items.map((project, index) => (
            <article key={project.title} className="flex min-h-[310px] flex-col justify-between bg-canvas p-7 md:p-9">
              <div className="flex items-start justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{project.type}</p>
                <p className="font-display text-xs font-bold text-ink-faint">{String(index + 1).padStart(2, '0')}</p>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold md:text-2xl">{project.title}</h3>
                <p className="mt-4 max-w-xl text-sm leading-7 text-ink-muted">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="border border-white/[0.08] px-2.5 py-1 text-[11px] text-ink-faint">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>

  )
}
