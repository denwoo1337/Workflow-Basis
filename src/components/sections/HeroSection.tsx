import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/config'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          {siteConfig.business.name}
        </h1>
        <p className="mt-4 text-xl text-muted-foreground md:text-2xl">
          {siteConfig.business.tagline}
        </p>
        <p className="mt-2 text-muted-foreground">
          {siteConfig.business.address.city} · {siteConfig.business.openingHours[0]}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="#kontakt">
            <Button size="lg">Jetzt anfragen</Button>
          </Link>
          <Link href="#leistungen">
            <Button size="lg" variant="outline">Unsere Leistungen</Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
