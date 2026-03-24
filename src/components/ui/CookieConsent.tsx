'use client'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface CookieConsentProps {
  serviceName: string
  privacyUrl?: string
  children: React.ReactNode
}

export function CookieConsent({ serviceName, privacyUrl = '/datenschutz', children }: CookieConsentProps) {
  const [accepted, setAccepted] = useState(false)

  if (accepted) return <>{children}</>

  return (
    <div className="flex flex-col items-center justify-center h-full bg-muted/50 p-8 text-center gap-4">
      <p className="text-sm text-muted-foreground max-w-md">
        Um {serviceName} zu laden, stimmen Sie der Übertragung von Daten an externe Anbieter zu.
        Weitere Informationen finden Sie in unserer{' '}
        <a href={privacyUrl} className="underline">Datenschutzerklärung</a>.
      </p>
      <Button onClick={() => setAccepted(true)}>
        {serviceName} laden
      </Button>
    </div>
  )
}
