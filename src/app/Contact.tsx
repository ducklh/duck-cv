import { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import type { Copy, Language } from './content'

export function Contact({ t, language }: { t: Copy; language: Language }) {
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const submitContact = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setContactStatus('sending')
    const element = event.currentTarget
    const form = new FormData(element)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.get('name'),
          email: form.get('email'),
          message: form.get('message'),
          language,
          timestamp: new Date().toISOString(),
        }),
      })
      if (!response.ok) throw new Error('Contact submission failed')
      element.reset()
      setContactStatus('sent')
    } catch {
      setContactStatus('error')
    }
  }

  return (
    <section id="contact" className="border-t border-white/[0.06] bg-canvas-elevated/50 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="section-label mb-4">{t.contact.label}</p>
            <h2 className="section-title">{t.contact.title}</h2>
            <p className="mt-7 max-w-md text-base leading-8 text-ink-muted">{t.contact.description}</p>
            <div className="mt-10 space-y-4">
              <a href="mailto:duclh.tech@gmail.com" className="flex items-center gap-4 text-sm text-ink-muted hover:text-ink">
                <FaEnvelope className="text-accent" /> duclh.tech@gmail.com
              </a>
              <a href="tel:+84865957009" className="flex items-center gap-4 text-sm text-ink-muted hover:text-ink">
                <FaPhone className="text-accent" /> +84 865 957 009
              </a>
              <p className="flex items-center gap-4 text-sm text-ink-muted">
                <FaMapMarkerAlt className="text-accent" /> {t.about.locationText}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form className="border border-white/[0.08] p-6 md:p-9" onSubmit={submitContact}>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="section-label">
                  {t.contact.name}
                  <input name="name" required className="mt-3 w-full border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case tracking-normal text-ink outline-none transition focus:border-accent/50" />
                </label>
                <label className="section-label">
                  {t.contact.email}
                  <input name="email" type="email" required className="mt-3 w-full border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case tracking-normal text-ink outline-none transition focus:border-accent/50" />
                </label>
              </div>
              <label className="section-label mt-6 block">
                {t.contact.message}
                <textarea name="message" required rows={5} className="mt-3 w-full resize-none border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm font-normal normal-case leading-7 tracking-normal text-ink outline-none transition focus:border-accent/50" />
              </label>
              <button type="submit" className="btn-primary mt-6 w-full" disabled={contactStatus === 'sending'}>
                {contactStatus === 'sending' ? t.contact.sending : t.contact.send}
              </button>
              {contactStatus === 'sent' && <p role="status" className="mt-4 text-sm text-signal">{t.contact.sent}</p>}
              {contactStatus === 'error' && <p role="alert" className="mt-4 text-sm text-rose-200">{t.contact.error}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
