import { CalendarDays } from 'lucide-react'
import { Container } from '../ui/Container'
import { Button } from '../ui/Button'
import { seriesLine } from '../../data/site'

const HERO_IMAGE = `${import.meta.env.BASE_URL}images/hero.jpg`

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-charcoal-border bg-charcoal">
      <div className="relative flex min-h-[640px] items-center lg:min-h-[700px]">
        <img
          src={HERO_IMAGE}
          alt="Toyota Land Cruiser FJ40 rouge sur les sables volcaniques au pied du mont Bromo"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-charcoal via-charcoal/85 to-charcoal/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-charcoal via-transparent to-charcoal/40"
        />

        <Container className="relative z-10 py-20 lg:py-28">
          <div className="flex max-w-3xl flex-col gap-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-sm bg-olive-drab px-3 py-1 font-mono text-label-sm tracking-wider text-on-olive-drab uppercase">
                GARAGE INDÉPENDANT SPÉCIALISTE LAND CRUISER
              </span>
              <span className="font-mono text-label-sm tracking-wider text-charcoal-muted tabular-nums uppercase">
                {seriesLine}
              </span>
            </div>

            <h1 className="font-headline text-display-xl-mobile uppercase tracking-tight text-balance text-on-charcoal md:text-display-xl">
              CONÇUS POUR ALLER PARTOUT. ENTRETENUS PAR DES SPÉCIALISTES.
            </h1>

            <p className="max-w-2xl font-body text-body-lg text-pretty text-on-charcoal">
              Entretien dédié, restauration complète et préparation overland pour toutes les générations de Toyota
              Land Cruiser.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/#contact" icon={CalendarDays}>
                Prendre rendez-vous
              </Button>
              <Button to="/builds" variant="secondary">
                Voir nos réalisations
              </Button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
