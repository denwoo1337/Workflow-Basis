import type { Metadata } from 'next'
import { Inter, Poppins, Raleway } from 'next/font/google'
import { siteConfig } from '@/lib/config'
import { generateLocalBusinessSchema, generatePageMetadata } from '@/lib/seo'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ weight: ['400', '600', '700'], subsets: ['latin'], variable: '--font-poppins' })
const raleway = Raleway({ subsets: ['latin'], variable: '--font-raleway' })

export const metadata: Metadata = generatePageMetadata(siteConfig, 'Startseite')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = generateLocalBusinessSchema(siteConfig)
  const fontVar = siteConfig.design.font === 'Poppins'
    ? poppins.variable
    : siteConfig.design.font === 'Raleway'
    ? raleway.variable
    : inter.variable

  return (
    <html lang="de" className={fontVar}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
