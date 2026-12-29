import { ArrowRight, HardHat, Mountain, Settings, Wrench, type LucideIcon } from 'lucide-react'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { supportedModels } from '../../data/site'

interface HomeService {
  icon: LucideIcon
  step: string
  title: string
  description: string
  meta: string
}

const services: HomeService[] = [
  {
    icon: Wrench,
    step: '01 // ENTRETIEN',
    title: 'Entretien courant & diagnostic',
    description:
      'Vidanges aux intervalles constructeur, réfection des pivots, réglage des soupapes et diagnostic Toyota Techstream.',
    meta: 'FLUIDES & FILTRES OEM',
  },
  {
    icon: HardHat,
    step: '02 // RESTAURATION',
    title: 'Restaurations complètes & collection',
    description:
      'Châssis sablé, réparation de corrosion au TIG, visserie zinguée et restaurations Séries 40 & 60 dignes d’un concours.',
    meta: 'RESTAURATION INTÉGRALE',
  },
  {
    icon: Mountain,
    step: '03 // EXPÉDITION',
    title: 'Préparation overland & raid',
    description:
      'Suspensions homologuées PTAC, blindage acier, blocages de pont, réservoirs longue distance et double batterie.',
    meta: 'SUSPENSION · BLINDAGE · 12 V',
  },
  {
    icon: Settings,
    step: '04 // MOTORISATION',
    title: 'Réfection & échange de moteurs',
    description:
      'Réfections 1HD-T, 1HZ, 2F et 1FZ-FE préparées, conversions H55F 5 vitesses et swaps turbo diesel.',
    meta: 'ESSENCE & TURBO DIESEL',
  },
]

export function HomeServices() {
  return (
    <section id="services" className="anchor-offset border-b border-sand-border bg-sand py-16 text-on-sand lg:py-24">
      <Container className="flex flex-col gap-12">
        <SectionHeading
          tone="onSand"
          eyebrow="SAVOIR-FAIRE DE L’ATELIER"
          title="DES INTERVENTIONS MÉCANIQUES DE PRÉCISION"
          description="Chaque pont est équipé pour les réfections de ponts rigides, le diagnostic d’injection diesel et les préparations d’expédition  sans marges de concession ni approximations."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, step, title, description, meta }) => (
            <article
              key={title}
              className="group flex h-full flex-col justify-between gap-6 rounded border border-sand-border bg-sand-elevated p-6 transition-colors hover:border-terracotta"
            >
              <div className="flex flex-col gap-5">
                <header className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-charcoal text-on-charcoal">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-label-sm uppercase tabular-nums text-sand-muted">{step}</span>
                </header>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-body-lg font-bold uppercase text-on-sand">{title}</h3>
                  <p className="font-body text-body-md text-pretty text-sand-muted">{description}</p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-sand-border pt-4">
                <span className="font-mono text-label-sm uppercase text-olive-drab">{meta}</span>
                <ArrowRight
                  className="h-6 w-6 text-terracotta-hover transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>

        <div
          id="models"
          className="anchor-offset flex flex-col justify-between gap-4 border-t border-sand-border pt-6 md:flex-row md:items-center"
        >
          <span className="font-mono text-label-sm tracking-wider uppercase text-sand-muted">
            CHÂSSIS PRIS EN CHARGE À L’ATELIER :
          </span>
          <ul className="flex flex-wrap items-center gap-2">
            {supportedModels.map((model) => (
              <li key={model}>
                <span
                  className={
                    model === 'PRADO'
                      ? 'inline-flex rounded-sm bg-olive-drab px-2.5 py-1 font-mono text-label-sm text-on-olive-drab'
                      : 'inline-flex rounded-sm bg-charcoal px-2.5 py-1 font-mono text-label-sm text-on-charcoal'
                  }
                >
                  {model}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
