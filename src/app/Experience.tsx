import type { Copy } from './content'

export function Experience({ t }: { t: Copy }) {
  return (
    <section id="experience" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="mb-14">
          <p className="section-label mb-4">{t.experience.label}</p>
          <h2 className="section-title">{t.experience.title}</h2>
        </div>
        <div className="border-t border-white/[0.08]">
          {t.experience.roles.map((role, index) => (
            <article key={role.company} className="grid gap-6 border-b border-white/[0.08] py-9 md:grid-cols-12 md:py-12">
              <div className="md:col-span-2">
                <p className="font-display text-xs font-bold text-ink-faint">{String(index + 1).padStart(2, '0')}</p>
                {'current' in role && role.current && (
                  <p className="mt-3 inline-block text-[10px] font-bold uppercase tracking-widest text-signal">
                    {t.experience.current}
                  </p>
                )}
              </div>
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-bold md:text-2xl">{role.title}</h3>
                <p className="mt-2 text-sm font-medium text-accent">{role.company}</p>
                <time className="mt-4 block text-xs uppercase tracking-[0.14em] text-ink-faint">{role.period}</time>
              </div>
              <div className="md:col-span-6">
                <p className="max-w-2xl text-sm leading-7 text-ink-muted">{role.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <span key={tag} className="border border-white/[0.08] px-3 py-1.5 text-xs text-ink-muted">{tag}</span>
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
