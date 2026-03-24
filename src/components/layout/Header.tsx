'use client'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/config'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold">
          {siteConfig.business.name}
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#leistungen" className="hover:text-primary transition-colors">Leistungen</Link>
          <Link href="#galerie" className="hover:text-primary transition-colors">Galerie</Link>
          <Link href="#kontakt" className="hover:text-primary transition-colors">Kontakt</Link>
        </nav>
        <a href={`tel:${siteConfig.business.phone}`}>
          <Button size="sm">
            <Phone className="mr-2 h-4 w-4" />
            {siteConfig.business.phone}
          </Button>
        </a>
      </div>
    </header>
  )
}
