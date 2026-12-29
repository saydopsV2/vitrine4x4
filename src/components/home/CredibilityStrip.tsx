import { BadgeCheck, Car, Compass, Factory, type LucideIcon } from 'lucide-react'
import { Container } from '../ui/Container'

interface Credential {
  icon: LucideIcon
  title: string
  subtitle: string
}

const credentials: Credential[] = [
  { icon: BadgeCheck, title: '20+ ans dédiés au Land Cruiser', subtitle: 'SPÉCIALISTES DE LA MARQUE' },
  { icon: Car, title: 'Séries 40 à 300', subtitle: 'PRADO INCLUS' },
  { icon: Factory, title: 'Pièces OEM d’origine', subtitle: 'COUPLES DE SERRAGE USINE' },
  { icon: Compass, title: 'Préparations overland sur mesure', subtitle: 'PENSÉES POUR L’EXPÉDITION' },
]

export function CredibilityStrip() {
  return (
    <section aria-label="Savoir-faire de l’atelier" className="border-b border-charcoal-border bg-charcoal-elevated">
      <Container>
        <div className="grid grid-cols-1 gap-px bg-charcoal-border sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex items-center gap-3.5 bg-charcoal-elevated p-5 lg:p-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-charcoal-border bg-charcoal text-terracotta">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-headline text-title-md uppercase tabular-nums text-on-charcoal">{title}</span>
                <span className="font-mono text-label-sm uppercase text-charcoal-muted">{subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
