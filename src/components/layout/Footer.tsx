import Link from 'next/link'
import { siteConfig } from '@/lib/config'

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="border-t bg-muted/50 py-8">
      <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">{siteConfig.business.name}</p>
        <p>{siteConfig.business.address.street}, {siteConfig.business.address.zip} {siteConfig.business.address.city}</p>
        <p>Tel: <a href={`tel:${siteConfig.business.phone}`} className="hover:underline">{siteConfig.business.phone}</a></p>
        <div className="mt-4 flex justify-center gap-4 text-xs">
          <Link href="/impressum" className="hover:underline">Impressum</Link>
          <Link href="/datenschutz" className="hover:underline">Datenschutz</Link>
        </div>
        <p className="mt-4">© {currentYear} {siteConfig.business.name}. Alle Rechte vorbehalten.</p>
      </div>
    </footer>
  )
}
