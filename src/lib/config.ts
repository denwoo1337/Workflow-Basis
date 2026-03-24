export type ContactProvider = 'resend' | 'formspree'
export type DesignStyle = 'modern' | 'classic' | 'bold'

export interface SiteConfig {
  business: {
    name: string
    tagline: string
    phone: string
    email: string
    address: {
      street: string
      city: string
      zip: string
      country: string
    }
    googleMapsUrl: string
    openingHours: string[]
  }
  services: Array<{
    title: string
    description: string
    icon: string
    price?: string
  }>
  gallery: Array<{
    src: string
    alt: string
  }>
  design: {
    primaryColor: string
    accentColor: string
    font: 'Inter' | 'Poppins' | 'Raleway'
    style: DesignStyle
    // modern  = klare Linien, Weißraum, serifenlos, subtile Schatten
    // classic = warme Töne, dezente Texturen, Rundungen, vertrauenswürdig
    // bold    = starke Kontraste, große Typografie, auffällige CTAs
  }
  contact: {
    provider: ContactProvider
    resendApiKey?: string
    formspreeId?: string
    recipientEmail: string
  }
  seo: {
    keywords: string[]
    businessCategory: string
    googleVerification?: string
  }
  legal: {
    companyType: string           // "Einzelunternehmen" | "GmbH" | "UG" | "GbR" etc.
    vatId?: string                // "DE123456789" (falls USt-ID vorhanden)
    registrationNumber?: string   // Handelsregisternummer (falls vorhanden)
    registrationCourt?: string    // "Amtsgericht München" (falls vorhanden)
    responsiblePerson: string     // Name der verantwortlichen Person (§5 TMG)
    privacyEmail: string          // E-Mail für Datenschutzanfragen
  }
}

// DEMO-KONFIGURATION — wird je Kundenprojekt vollständig ersetzt
export const siteConfig: SiteConfig = {
  business: {
    name: 'Mustermann Kfz-Aufbereitung',
    tagline: 'Ihr Fahrzeug. Unser Handwerk.',
    phone: '+49 89 123456',
    email: 'info@mustermann-kfz.de',
    address: {
      street: 'Musterstraße 1',
      city: 'München',
      zip: '80331',
      country: 'DE',
    },
    googleMapsUrl: 'https://maps.google.com/?q=Musterstraße+1+München',
    openingHours: ['Mo-Fr 08:00-18:00', 'Sa 09:00-14:00'],
  },
  services: [
    {
      title: 'Innenreinigung',
      description: 'Gründliche Reinigung des gesamten Fahrzeuginnenraums.',
      icon: 'Armchair',
      price: 'ab 79 €',
    },
    {
      title: 'Außenreinigung',
      description: 'Handwäsche, Politur und Lackpflege für strahlenden Glanz.',
      icon: 'Sparkles',
      price: 'ab 49 €',
    },
    {
      title: 'Komplettaufbereitung',
      description: 'Innen- und Außenreinigung inkl. Motorwäsche.',
      icon: 'Car',
      price: 'ab 149 €',
    },
  ],
  gallery: [
    { src: '/images/before-after-1.jpg', alt: 'Vorher-Nachher Innenreinigung' },
    { src: '/images/before-after-2.jpg', alt: 'Vorher-Nachher Politur' },
    { src: '/images/work-1.jpg', alt: 'Fahrzeugaufbereitung München' },
  ],
  design: {
    primaryColor: '#1a56db',
    accentColor: '#f97316',
    font: 'Inter',
    style: 'modern',
  },
  contact: {
    provider: 'resend',
    recipientEmail: 'info@mustermann-kfz.de',
  },
  seo: {
    keywords: ['Autoaufbereitung München', 'Fahrzeugpflege Bayern', 'Kfz Aufbereitung'],
    businessCategory: 'AutoBodyShop',
  },
  legal: {
    companyType: 'Einzelunternehmen',
    responsiblePerson: 'Max Mustermann',
    privacyEmail: 'datenschutz@mustermann-kfz.de',
  },
}
