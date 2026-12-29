import type { RefObject } from 'react'
import { Hammer } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import type { Build } from '../../data/builds'

interface SpotlightProps {
  build: Build
  spotlightRef: RefObject<HTMLElement | null>
}

export function Spotlight({ build, spotlightRef }: SpotlightProps) {
  const specs = [
    { label: 'CODE CHÂSSIS', value: build.specs.chassis },
    { label: 'MOTORISATION', value: build.specs.engine },
    { label: 'SUSPENSION', value: build.specs.suspension },
    { label: 'HEURES ATELIER', value: build.specs.hours },
  ]

  return (
    <section
      ref={spotlightRef}
      id="spotlight"
      className="anchor-offset border-b border-sand-border bg-sand py-16 text-on-sand lg:py-24"
    >
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm tracking-widest text-terracotta-hover uppercase">
              VÉHICULE À LA UNE
            </span>
            <h2 className="font-headline text-headline-lg uppercase text-on-sand">{build.name.toUpperCase()}</h2>
          </div>
          <Badge className="px-3 py-1.5 tracking-wider">{build.badge}</Badge>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="min-h-[380px] overflow-hidden rounded-md border border-sand-border bg-charcoal lg:col-span-7">
            <img
              key={build.id}
              src={build.image}
              alt={build.imageAlt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-md border border-sand-border bg-sand-elevated p-6 sm:p-8 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <p className="font-body text-body-md text-pretty text-sand-muted">{build.summary}</p>

              <dl className="grid grid-cols-1 gap-4 border-t border-sand-border pt-4 sm:grid-cols-2">
                {specs.map((spec) => (
                  <div key={spec.label} className="flex flex-col gap-0.5">
                    <dt className="font-mono text-label-sm uppercase text-sand-muted">{spec.label}</dt>
                    <dd className="font-headline text-title-md uppercase tabular-nums text-on-sand">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="flex flex-col gap-2 border-t border-sand-border pt-4">
                <span className="font-mono text-label-sm uppercase text-sand-muted">TRAVAUX CLÉS</span>
                <p className="font-body text-body-sm text-on-sand">{build.upgrades}</p>
              </div>
            </div>

            <Button to="/#contact" icon={Hammer} fullWidth>
              Commander une réalisation similaire
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
