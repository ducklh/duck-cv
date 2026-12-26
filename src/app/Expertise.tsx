import type { Copy } from './content'

export function Expertise({ t }: { t: Copy }) {
  return (
    <section id="expertise" className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="mb-14">
          <p className="section-label mb-4">{t.expertise.label}</p>
          <h2 className="section-title">{t.expertise.title}</h2>
        </div>
        <div className="grid border-l border-t border-white/[0.06] md:grid-cols-2 lg:grid-cols-3">
          {t.expertise.groups.map(([title, skills], index) => (
            <article key={title} className="border-b border-r border-white/[0.06] p-7 md:p-9">
              <div className="mb-10 flex items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{String(index + 1).padStart(2, '0')}</p>
                <div className="h-px w-10 bg-white/[0.12]" />
              </div>
              <h3 className="font-display text-lg font-bold">{title}</h3>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {skills.map((skill) => (
                  <span key={skill} className="text-sm text-ink-muted">{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <p className="section-label mb-5">{t.certifications}</p>
          <div className="grid gap-px overflow-hidden border border-white/[0.06] bg-white/[0.06] md:grid-cols-2">
            {['Professional Scrum Master I', 'Professional Scrum Master II'].map((certificate) => (
              <div key={certificate} className="flex items-center justify-between bg-canvas p-6 md:p-8">
                <p className="font-display text-sm font-bold md:text-base">{certificate}</p>
                <span className="text-xs text-ink-faint">2024</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
