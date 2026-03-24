import { siteConfig } from '@/lib/config'
import { CookieConsent } from '@/components/ui/CookieConsent'

export function MapSection() {
  return (
    <section className="h-[400px] w-full">
      <CookieConsent serviceName="Google Maps">
        <iframe
          title={`Standort ${siteConfig.business.name}`}
          src={siteConfig.business.googleMapsUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </CookieConsent>
    </section>
  )
}
