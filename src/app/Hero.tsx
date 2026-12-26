import Image from 'next/image'
import { FaArrowDown, FaGithub, FaLinkedin } from 'react-icons/fa'
import type { Copy } from './content'

export function Hero({ t }: { t: Copy }) {
  return (
    <section id="top" className="relative flex min-h-[760px] items-end pb-16 pt-32 md:min-h-screen md:pb-20">
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="hero-copy lg:col-span-8">
            <p className="section-label mb-7">{t.hero.greeting}</p>
            <h1 className="font-display text-[clamp(min(12vw,3.25rem),8vw,7.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em]">
              <span className="block">{t.hero.title}</span>
              <span className="mt-3 block text-accent-light">{t.hero.accent}</span>
            </h1>
            <p className="mt-8 max-w-2xl text-sm font-medium uppercase leading-relaxed tracking-[0.16em] text-signal md:text-base">
              {t.hero.designation}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-ink-muted md:text-lg">
              {t.hero.description}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#about" className="btn-primary">
                {t.hero.explore} <FaArrowDown className="ml-3 text-xs" />
              </a>
              <a href="https://github.com/ducklh" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FaGithub className="mr-3" /> {t.hero.github}
              </a>
              <a href="https://linkedin.com/in/duclehong" target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FaLinkedin className="mr-3" /> {t.hero.linkedin}
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="relative isolate ml-auto w-full max-w-[320px]">
              <div className="aspect-[4/5] overflow-hidden border border-white/[0.09] bg-canvas-elevated">
                <Image
                  src="/avatar.jpg"
                  alt="Lê Hồng Đức"
                  width={640}
                  height={800}
                  className="h-full w-full object-cover grayscale-[15%]"
                  priority
                />
              </div>
              <div className="absolute -bottom-3 -left-3 h-full w-full border border-accent/20 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
