'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { siteConfig } from '@/lib/config'

export function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const formData = new FormData(e.currentTarget)
    const data = Object.fromEntries(formData)

    if (siteConfig.contact.provider === 'formspree' && siteConfig.contact.formspreeId) {
      const res = await fetch(`https://formspree.io/f/${siteConfig.contact.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } else {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      setStatus(res.ok ? 'sent' : 'error')
    }
  }

  return (
    <section id="kontakt" className="py-16 md:py-24">
      <div className="container mx-auto px-4 max-w-xl">
        <h2 className="text-3xl font-bold text-center mb-12">Kontakt aufnehmen</h2>
        {status === 'sent' ? (
          <p className="text-center text-green-600 font-semibold">Danke! Wir melden uns bald bei Ihnen.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><Label htmlFor="name">Name</Label><Input id="name" name="name" required /></div>
            <div><Label htmlFor="email">E-Mail</Label><Input id="email" name="email" type="email" required /></div>
            <div><Label htmlFor="message">Nachricht</Label><Textarea id="message" name="message" rows={5} required /></div>
            <div className="flex items-start gap-2">
              <Checkbox id="privacy" name="privacy" required />
              <label htmlFor="privacy" className="text-sm text-muted-foreground leading-relaxed">
                Ich habe die <a href="/datenschutz" className="underline" target="_blank">Datenschutzerklärung</a> gelesen
                und stimme der Verarbeitung meiner Daten zur Bearbeitung meiner Anfrage zu (Art. 6 Abs. 1 lit. b DSGVO). *
              </label>
            </div>
            <Button type="submit" className="w-full" disabled={status === 'sending'}>
              {status === 'sending' ? 'Wird gesendet...' : 'Nachricht senden'}
            </Button>
            {status === 'error' && <p className="text-red-500 text-sm text-center">Fehler beim Senden. Bitte versuchen Sie es erneut.</p>}
          </form>
        )}
      </div>
    </section>
  )
}
