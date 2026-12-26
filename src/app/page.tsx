'use client'

import { useEffect, useState } from 'react'
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa'
import { translations, type Language } from './content'
import { Header } from './Header'
import { Hero } from './Hero'
import { About } from './About'
import { Experience } from './Experience'
import { Expertise } from './Expertise'
import { Projects } from './Projects'
import { Contact } from './Contact'

export default function Home() {
  const [language, setLanguage] = useState<Language>('vi')
  const t = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <main className="min-h-screen overflow-x-clip bg-canvas text-ink">
      <div className="ambient-glow" aria-hidden="true" />
      <div className="grain-overlay" aria-hidden="true" />
      <Header t={t} language={language} setLanguage={setLanguage} />
      <Hero t={t} />
      <About t={t} />
      <Experience t={t} />
      <Expertise t={t} />
      <Projects t={t} />
      <Contact t={t} language={language} />
      <footer className="border-t border-white/[0.06] py-10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-5 px-5 md:flex-row md:px-10 lg:px-16">
          <p className="text-xs text-ink-faint">© {new Date().getFullYear()} Lê Hồng Đức</p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/ducklh" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-ink-faint transition hover:text-accent">
              <FaGithub />
            </a>
            <a href="https://linkedin.com/in/duclehong" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-ink-faint transition hover:text-accent">
              <FaLinkedin />
            </a>
            <a href="mailto:duclh.tech@gmail.com" aria-label="Email" className="text-ink-faint transition hover:text-accent">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
