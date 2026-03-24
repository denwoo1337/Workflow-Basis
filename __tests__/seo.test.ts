import { generateLocalBusinessSchema, generatePageMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/config'

describe('generateLocalBusinessSchema', () => {
  it('returns valid Schema.org LocalBusiness JSON-LD', () => {
    const schema = generateLocalBusinessSchema(siteConfig)
    expect(schema['@context']).toBe('https://schema.org')
    expect(schema['@type']).toBe(siteConfig.seo.businessCategory)
    expect(schema.name).toBe(siteConfig.business.name)
    expect(schema.telephone).toBe(siteConfig.business.phone)
    expect(schema.address['@type']).toBe('PostalAddress')
    expect(schema.address.addressLocality).toBe(siteConfig.business.address.city)
  })

  it('includes opening hours', () => {
    const schema = generateLocalBusinessSchema(siteConfig)
    expect(schema.openingHours).toEqual(siteConfig.business.openingHours)
  })
})

describe('generatePageMetadata', () => {
  it('generates correct title format', () => {
    const meta = generatePageMetadata(siteConfig, 'Startseite')
    expect(meta.title).toContain(siteConfig.business.name)
    expect(meta.title).toContain(siteConfig.business.address.city)
  })

  it('includes keywords in description', () => {
    const meta = generatePageMetadata(siteConfig, 'Startseite')
    expect(typeof meta.description).toBe('string')
    expect((meta.description as string).length).toBeGreaterThan(50)
  })
})
