import type { Copy } from './content'

export function About({ t }: { t: Copy }) {
  return (
    <>
    <section id="about" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="section-label">{t.about.label}</p>
          </div>
          <div className="lg:col-span-9">
            <h2 className="section-title max-w-4xl">{t.about.title}</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <p className="text-base leading-8 text-ink-muted">{t.about.paragraph1}</p>
              <p className="text-base leading-8 text-ink-muted">{t.about.paragraph2}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid border-l border-t border-white/[0.06] md:grid-cols-3">
          {[
            [t.about.education, t.about.educationText],
            [t.about.experience, t.about.experienceText],
            [t.about.location, t.about.locationText],
          ].map(([label, value]) => (
            <div key={label} className="border-b border-r border-white/[0.06] p-7 md:p-9">
              <p className="section-label mb-5 text-[10px]">{label}</p>
              <p className="max-w-sm text-sm leading-7 text-ink-muted">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="section-label mb-4">Principles</p>
            <h2 className="section-title">{t.philosophy.title}</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-ink-muted">{t.philosophy.intro}</p>
        </div>
        <div className="grid border-l border-t border-white/[0.06] md:grid-cols-2 lg:grid-cols-4">
          {t.philosophy.items.map(([number, title, description]) => (
            <article key={number} className="min-h-[230px] border-b border-r border-white/[0.06] p-7 md:p-8">
              <p className="font-display text-xs font-bold text-accent">{number}</p>
              <h3 className="mt-12 font-display text-xl font-bold">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-ink-muted">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
