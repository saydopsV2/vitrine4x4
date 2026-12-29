import { Check } from 'lucide-react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import { servicePackages, type ServicePackage } from '../../data/services'

function PackageCard({ servicePackage }: { servicePackage: ServicePackage }) {
  const { tier, duration, badgeTone, name, price, priceNote, description, features, ctaLabel, featured } =
    servicePackage

  return (
    <article
      className={cn(
        'flex h-full flex-col justify-between gap-8 rounded p-6 sm:p-8',
        featured ? 'border-2 border-terracotta bg-charcoal text-on-charcoal' : 'border border-sand-border bg-sand-elevated',
      )}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              'font-mono text-label-sm uppercase tabular-nums',
              featured ? 'text-charcoal-muted' : 'text-sand-muted',
            )}
          >
            {tier}
          </span>
          <Badge tone={badgeTone}>{duration}</Badge>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className={cn('font-headline text-headline-md uppercase', featured ? 'text-on-charcoal' : 'text-on-sand')}>
            {name}
          </h3>
          <div className="flex flex-wrap items-baseline gap-2">
            <span
              className={cn(
                'font-headline text-display-lg uppercase tabular-nums',
                featured ? 'text-on-charcoal' : 'text-on-sand',
              )}
            >
              {price}
            </span>
            <span
              className={cn(
                'font-mono text-label-sm uppercase',
                featured ? 'text-charcoal-muted' : 'text-sand-muted',
              )}
            >
              {priceNote}
            </span>
          </div>
          <p className={cn('font-body text-body-md text-pretty', featured ? 'text-charcoal-muted' : 'text-sand-muted')}>
            {description}
          </p>
        </div>

        <ul
          className={cn(
            'flex flex-col gap-3 border-t pt-4 font-body text-body-md',
            featured ? 'border-charcoal-border text-on-charcoal' : 'border-sand-border text-on-sand',
          )}
        >
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className={cn('mt-0.5 h-5 w-5 shrink-0', featured ? 'text-terracotta' : 'text-olive-drab')}
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <Button to="/#contact" variant={featured ? 'primary' : 'outline-sand'} fullWidth>
        {ctaLabel}
      </Button>
    </article>
  )
}

export function PackagesSection() {
  return (
    <section id="packages" className="anchor-offset border-b border-sand-border bg-sand py-16 text-on-sand lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          tone="onSand"
          size="headline"
          eyebrow="FORFAITS D’ENTRETIEN PAR PALIER"
          title="DU CONTRÔLE INITIAL À LA RÉVISION EXPÉDITION"
          description="Tous les forfaits comprennent des filtres Toyota OEM, joints neufs et un rapport d’inspection numérique photographié avant tout travaux complémentaires."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {servicePackages.map((servicePackage) => (
            <PackageCard key={servicePackage.tier} servicePackage={servicePackage} />
          ))}
        </div>
      </Container>
    </section>
  )
}
