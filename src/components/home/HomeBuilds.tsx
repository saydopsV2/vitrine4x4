import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/cn'
import { featuredBuilds } from '../../data/builds'

export function HomeBuilds() {
  return (
    <section id="builds" className="anchor-offset border-b border-charcoal-border bg-charcoal py-16 text-on-charcoal lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow="VÉHICULES CLIENTS TERMINÉS"
          title="NOS RÉALISATIONS À LA UNE"
          description="Restaurations récentes et véhicules d’expédition sortis de nos ateliers, préparés pour traverser des continents sans arrière-pensée."
        >
          <Link
            to="/builds"
            className="inline-flex items-center gap-2 font-headline text-label-lg tracking-wider text-terracotta uppercase transition-colors hover:text-on-charcoal"
          >
            Parcourir toutes les réalisations
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {featuredBuilds.map((build) => (
            <Link
              key={build.id}
              to={`/builds?build=${build.id}`}
              className={cn(
                'group flex flex-col overflow-hidden rounded border border-charcoal-border bg-charcoal-elevated transition-colors hover:border-terracotta',
                build.wide ? 'lg:col-span-7' : 'lg:col-span-5',
              )}
            >
              <div
                className={cn(
                  'overflow-hidden bg-charcoal',
                  build.imageSize === 'lg' ? 'h-72 lg:h-80' : 'h-64 lg:h-72',
                )}
              >
                <img
                  src={build.image}
                  alt={build.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-3 p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{build.series}</Badge>
                    {build.extraBadge ? <Badge tone="outline">{build.extraBadge}</Badge> : null}
                  </div>
                  <span className="font-mono text-label-sm tabular-nums text-charcoal-muted">{build.tag}</span>
                </div>
                <h3 className="font-headline text-headline-md uppercase text-on-charcoal transition-colors group-hover:text-terracotta">
                  {build.name}
                </h3>
                <p className="font-body text-body-md text-pretty text-charcoal-muted">{build.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  )
}
