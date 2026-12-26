import { useState } from 'react'
import type { Copy, Language } from './content'

export function Header({ t, language, setLanguage }: { t: Copy; language: Language; setLanguage: (locale: Language) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const links = ['about', 'experience', 'expertise', 'projects', 'contact'] as const

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10 lg:px-16">
        <a href="#top" onClick={closeMenu} className="font-display text-sm font-bold uppercase tracking-[0.22em] text-ink" aria-label="Lê Hồng Đức">
          LHD<span className="ml-1 text-accent">.</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.menu}>
          {links.map((key) => (
            <a key={key} href={`#${key}`} className="text-sm font-medium text-ink-muted transition-colors hover:text-ink">
              {t.nav[key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-full border border-white/[0.08] p-1" aria-label={t.nav.language}>
            {(['vi', 'en', 'ja'] as const).map((locale) => (
              <button
                key={locale}
                type="button"
                onClick={() => setLanguage(locale)}
                className={`rounded-full px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-widest transition ${
                  language === locale ? 'bg-accent/15 text-accent-light' : 'text-ink-muted hover:text-ink'
                }`}
                aria-pressed={language === locale}
              >
                {locale}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center border border-white/[0.08] text-xs lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={t.nav.menu}
          >
            {menuOpen ? '×' : '≡'}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/[0.06] bg-canvas px-5 py-5 lg:hidden" aria-label={t.nav.menu}>
          <div className="grid gap-4">
            {links.map((key) => (
              <a key={key} href={`#${key}`} onClick={closeMenu} className="font-display text-sm font-semibold text-ink-muted">
                {t.nav[key]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
