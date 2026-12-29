import { ReceiptText, ShieldCheck } from 'lucide-react'
import { Container } from '../ui/Container'

const WORKSHOP_IMAGE = `${import.meta.env.BASE_URL}images/workshop.jpg`

const features = [
  {
    icon: ReceiptText,
    accent: 'text-terracotta-hover',
    title: 'Tarifs transparents',
    description: 'Devis main-d’œuvre et pièces OEM détaillés, validés avant intervention.',
  },
  {
    icon: ShieldCheck,
    accent: 'text-olive-drab',
    title: 'Normes OEM',
    description: 'Joints, roulements et couples de serrage Toyota d’origine.',
  },
]

export function WorkshopSection() {
  return (
    <section id="workshop" className="anchor-offset border-b border-sand-border bg-sand py-16 text-on-sand lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-md border border-sand-border bg-charcoal">
              <img
                src={WORKSHOP_IMAGE}
                alt="Pont d’atelier équipé, établis et outillage de maintenance constructeur"
                loading="lazy"
                decoding="async"
                className="h-[420px] w-full object-cover lg:h-[500px]"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-charcoal-border bg-charcoal p-4 text-on-charcoal">
                <span className="font-mono text-label-sm tracking-wider uppercase">PONT 02 // ÉTABLI PONT &amp; CHÂSSIS</span>
                <span className="font-mono text-label-sm uppercase text-charcoal-muted">MANUELS D’ATELIER D’ORIGINE</span>
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-3">
              <span className="font-mono text-label-sm tracking-widest text-terracotta-hover uppercase">
                L’ATELIER &amp; NOTRE PHILOSOPHIE
              </span>
              <h2 className="font-headline text-headline-lg-mobile uppercase text-balance text-on-sand md:text-display-lg">
                CONÇUS POUR DURER SUR LA ROUTE.
              </h2>
            </div>

            <p className="font-body text-body-lg text-pretty text-sand-muted">
              Nous ne travaillons ni sur les voitures de tous les jours ni sur les utilitaires de flotte. Chaque pont
              élévateur, clé dynamométrique et outil de diagnostic de Weld n' Rust 4X4 n’existe que pour un seul
              modèle : le Toyota Land Cruiser.
            </p>

            <p className="font-body text-body-md text-pretty text-sand-muted">
              Qu’il s’agisse d’un FJ40 de 1978 à sauver de la corrosion ou d’une Série 300 à préparer pour la
              traversée du désert, nous travaillons strictement selon les normes OEM Toyota. Vous recevez un devis
              détaillé avant le premier tour de clé, des photos d’avancement et des pièces japonaises d’origine là où
              la fiabilité compte le plus.
            </p>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              {features.map(({ icon: Icon, accent, title, description }) => (
                <div key={title} className="flex items-start gap-3 rounded border border-sand-border bg-sand-elevated p-4">
                  <Icon className={`h-5 w-5 shrink-0 ${accent}`} aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <span className="font-headline text-headline-sm uppercase text-on-sand">{title}</span>
                    <span className="font-body text-body-sm text-sand-muted">{description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
