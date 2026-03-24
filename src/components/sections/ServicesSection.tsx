import * as LucideIcons from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/lib/config'

type LucideIcon = React.ComponentType<{ className?: string }>

export function ServicesSection() {
  return (
    <section id="leistungen" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Unsere Leistungen</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.services.map((service) => {
            const Icon = ((LucideIcons as unknown) as Record<string, LucideIcon>)[service.icon] ?? LucideIcons.Star
            return (
              <Card key={service.title} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <Icon className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{service.description}</p>
                  {service.price && (
                    <Badge variant="secondary" className="mt-3">{service.price}</Badge>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
