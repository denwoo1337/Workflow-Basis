import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: `Impressum | ${siteConfig.business.name}`,
  robots: { index: false },  // Impressum nicht in Google-Index
}

export default function ImpressumPage() {
  const { business, legal } = siteConfig
  return (
    <main className="container mx-auto px-4 py-16 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Impressum</h1>

      <section className="space-y-2 mb-8">
        <h2 className="text-xl font-semibold">Angaben gemäß §5 TMG</h2>
        <p>{business.name}</p>
        <p>{legal.companyType}</p>
        <p>{business.address.street}</p>
        <p>{business.address.zip} {business.address.city}</p>
      </section>

      <section className="space-y-2 mb-8">
        <h2 className="text-xl font-semibold">Kontakt</h2>
        <p>Telefon: <a href={`tel:${business.phone}`} className="underline">{business.phone}</a></p>
        <p>E-Mail: <a href={`mailto:${business.email}`} className="underline">{business.email}</a></p>
      </section>

      {(legal.registrationNumber || legal.vatId) && (
        <section className="space-y-2 mb-8">
          <h2 className="text-xl font-semibold">Registerangaben</h2>
          {legal.registrationNumber && <p>Registernummer: {legal.registrationNumber}</p>}
          {legal.registrationCourt && <p>Registergericht: {legal.registrationCourt}</p>}
          {legal.vatId && <p>Umsatzsteuer-ID: {legal.vatId}</p>}
        </section>
      )}

      <section className="space-y-2 mb-8">
        <h2 className="text-xl font-semibold">Verantwortlich für den Inhalt (§55 Abs. 2 RStV)</h2>
        <p>{legal.responsiblePerson}</p>
        <p>{business.address.street}, {business.address.zip} {business.address.city}</p>
      </section>

      <section className="text-sm text-muted-foreground space-y-4">
        <h2 className="text-base font-semibold text-foreground">Haftungsausschluss</h2>
        <p>
          Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
          Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
          Als Diensteanbieter sind wir gemäß §7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
          nach den allgemeinen Gesetzen verantwortlich.
        </p>
        <p>
          <strong>Urheberrecht:</strong> Die durch die Seitenbetreiber erstellten Inhalte und Werke
          auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung,
          Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen
          der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
        </p>
      </section>
    </main>
  )
}
