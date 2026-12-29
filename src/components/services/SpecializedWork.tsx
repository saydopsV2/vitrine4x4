import { useRef, useState, type KeyboardEvent } from 'react'
import { Container } from '../ui/Container'
import { cn } from '../../lib/cn'
import { specializedCategories } from '../../data/services'

export function SpecializedWork() {
  const [activeId, setActiveId] = useState(specializedCategories[0].id)
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({})

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return

    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const next = specializedCategories[(index + direction + specializedCategories.length) % specializedCategories.length]

    setActiveId(next.id)
    tabRefs.current[next.id]?.focus()
  }

  return (
    <section className="border-b border-charcoal-border bg-charcoal py-16 text-on-charcoal lg:py-24">
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-label-sm tracking-widest text-charcoal-muted uppercase">PRESTATIONS SPÉCIALISÉES</span>
            <h2 className="font-headline text-headline-lg-mobile uppercase text-on-charcoal md:text-headline-lg">
              PRÉPARATIONS SUR MESURE, RESTAURATION &amp; MOTORISATION
            </h2>
          </div>

          <div role="tablist" aria-label="Catégories de prestations spécialisées" className="flex flex-wrap items-center gap-2">
            {specializedCategories.map((category, index) => {
              const selected = category.id === activeId

              return (
                <button
                  key={category.id}
                  ref={(element) => {
                    tabRefs.current[category.id] = element
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={cn(
                    'cursor-pointer rounded px-4 py-2.5 font-headline text-label-lg tracking-wider uppercase transition-colors',
                    selected
                      ? 'bg-terracotta text-on-terracotta'
                      : 'border border-charcoal-border bg-charcoal-elevated text-charcoal-muted hover:text-on-charcoal',
                  )}
                >
                  {category.label}
                </button>
              )
            })}
          </div>
        </div>

        {specializedCategories.map((category) => (
          <div
            key={category.id}
            id={`panel-${category.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${category.id}`}
            className={
              category.id === activeId ? 'grid grid-cols-1 gap-6 md:grid-cols-2' : 'hidden'
            }
          >
            {category.items.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded border border-charcoal-border bg-charcoal-elevated p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <h3 className="font-headline text-headline-sm uppercase text-on-charcoal">{item.title}</h3>
                  <span className="font-mono text-mono-md tabular-nums text-on-charcoal">{item.price}</span>
                </div>
                <p className="font-body text-body-md text-pretty text-charcoal-muted">{item.description}</p>
              </div>
            ))}
          </div>
        ))}
      </Container>
    </section>
  )
}
