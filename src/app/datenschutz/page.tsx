import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: `Datenschutzerklärung | ${siteConfig.business.name}`,
  robots: { index: false },
}

export default function DatenschutzPage() {
  const { business, legal } = siteConfig
  return (
    <main className="container mx-auto px-4 py-16 max-w-2xl prose prose-slate">
      <h1>Datenschutzerklärung</h1>

      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich im Sinne der DSGVO ist:<br />
        {business.name}<br />
        {business.address.street}<br />
        {business.address.zip} {business.address.city}<br />
        E-Mail: <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>
      </p>

      <h2>2. Erhebung und Verarbeitung personenbezogener Daten</h2>
      <p>
        Wir erheben personenbezogene Daten nur, wenn Sie uns diese freiwillig, z.B. über
        unser Kontaktformular, mitteilen. Die von Ihnen übermittelten Daten (Name, E-Mail-Adresse,
        Nachricht) werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht
        an Dritte weitergegeben.
      </p>
      <p>Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung).</p>

      <h2>3. Kontaktformular</h2>
      <p>
        Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus
        dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks
        Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
        Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
      </p>

      <h2>4. Google Maps</h2>
      <p>
        Diese Website nutzt Google Maps zur Darstellung interaktiver Karten. Anbieter ist
        Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA. Zur Nutzung
        der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern.
        Diese Informationen werden in der Regel an einen Server von Google in den USA
        übertragen. Google Maps wird nur nach Ihrer ausdrücklichen Einwilligung geladen
        (Two-Click-Lösung). Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.
      </p>

      <h2>5. Ihre Rechte (Art. 15–22 DSGVO)</h2>
      <p>Sie haben das Recht auf:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
      </ul>
      <p>
        Zur Ausübung Ihrer Rechte wenden Sie sich an: <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a>
      </p>
      <p>
        Sie haben zudem das Recht, sich bei der zuständigen Datenschutz-Aufsichtsbehörde
        zu beschweren.
      </p>

      <h2>6. Hosting</h2>
      <p>
        Diese Website wird bei Vercel Inc., 340 Pine Street Suite 603, San Francisco,
        CA 94104, USA gehostet. Vercel ist unter dem EU-US Data Privacy Framework zertifiziert.
        Details: <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener">vercel.com/legal/privacy-policy</a>
      </p>

      <p className="text-sm text-muted-foreground mt-8">
        <strong>Hinweis:</strong> Dieser Mustertext ersetzt keine individuelle Rechtsberatung.
        Bitte lassen Sie Ihre Datenschutzerklärung von einem Anwalt prüfen.
      </p>
    </main>
  )
}
