import { useState } from 'react'
import { Container } from '../ui/Container'
import { Badge } from '../ui/Badge'
import { cn } from '../../lib/cn'
import { buildFilters, builds, type Build, type BuildFilter } from '../../data/builds'

interface BuildGalleryProps {
  selectedId: string
  onInspect: (build: Build) => void
}

export function BuildGallery({ selectedId, onInspect }: BuildGalleryProps) {
  const [filter, setFilter] = useState<BuildFilter>('all')

  const visibleBuilds = builds.filter((build) => filter === 'all' || build.category === filter)

  return (
    <section id="gallery" className="anchor-offset border-b border-charcoal-border bg-charcoal py-16 text-on-charcoal lg:py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-sm tracking-widest text-charcoal-muted uppercase">ARCHIVES DES RÉALISATIONS</span>
            <h2 className="font-headline text-headline-lg uppercase text-on-charcoal">SÉLECTIONNEZ UN VÉHICULE POUR SA FICHE TECHNIQUE</h2>
          </div>

          <div role="group" aria-label="Filtrer les réalisations par série" className="flex flex-wrap items-center gap-2">
            {buildFilters.map((option) => {
              const active = option.value === filter

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    'cursor-pointer rounded px-4 py-2 font-headline text-label-lg tracking-wider uppercase transition-colors',
                    active
                      ? 'bg-terracotta text-on-terracotta'
                      : 'border border-charcoal-border bg-charcoal-elevated text-charcoal-muted hover:text-on-charcoal',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleBuilds.map((build) => (
            <article
              key={build.id}
              className={cn(
                'group flex h-full flex-col justify-between overflow-hidden rounded border bg-charcoal-elevated transition-colors hover:border-terracotta',
                build.id === selectedId ? 'border-terracotta' : 'border-charcoal-border',
              )}
            >
              <div>
                <div className="h-56 overflow-hidden bg-charcoal">
                  <img
                    src={build.image}
                    alt={build.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col gap-3 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge>{build.series}</Badge>
                    <span className="font-mono text-label-sm tabular-nums text-charcoal-muted">{build.tag}</span>
                  </div>
                  <h3 className="font-headline text-headline-sm uppercase text-on-charcoal">{build.name}</h3>
                  <p className="font-body text-body-sm text-pretty text-charcoal-muted">{build.cardSummary}</p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onInspect(build)}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded border border-charcoal-border bg-charcoal px-4 py-2.5 font-headline text-label-lg tracking-wider text-on-charcoal uppercase transition-colors hover:border-terracotta"
                >
                  {build.id === selectedId ? 'Fiche affichée' : 'Voir la fiche technique'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
