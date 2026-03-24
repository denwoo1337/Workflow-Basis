import type { SiteConfig } from './config'
import type { Metadata } from 'next'

export function generateLocalBusinessSchema(config: SiteConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': config.seo.businessCategory,
    name: config.business.name,
    description: config.business.tagline,
    telephone: config.business.phone,
    email: config.business.email,
    url: '', // wird zur Laufzeit gesetzt
    openingHours: config.business.openingHours,
    address: {
      '@type': 'PostalAddress',
      streetAddress: config.business.address.street,
      addressLocality: config.business.address.city,
      postalCode: config.business.address.zip,
      addressCountry: config.business.address.country,
    },
  }
}

export function generatePageMetadata(
  config: SiteConfig,
  pageName: string
): Metadata {
  const title = `${config.business.name} | ${pageName} in ${config.business.address.city}`
  const description = `${config.business.tagline} — ${config.seo.keywords.slice(0, 3).join(', ')}. Jetzt Kontakt aufnehmen!`

  return {
    title,
    description,
    keywords: config.seo.keywords,
    openGraph: {
      title,
      description,
      locale: 'de_DE',
      type: 'website',
    },
    ...(config.seo.googleVerification && {
      verification: { google: config.seo.googleVerification },
    }),
  }
}
