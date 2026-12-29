import { usePageMeta } from '../hooks/usePageMeta'
import { PageBanner } from '../components/ui/PageBanner'
import { CtaBanner } from '../components/ui/CtaBanner'
import { PackagesSection } from '../components/services/PackagesSection'
import { SpecializedWork } from '../components/services/SpecializedWork'
import { SeriesMatrix } from '../components/services/SeriesMatrix'
import { workshopRates } from '../data/services'

export function ServicesPage() {
  usePageMeta(
    "Prestations & tarifs  Weld n' Rust 4X4",
    'Taux horaires transparents, intervalles d’entretien aux spécifications constructeur et forfaits expédition à périmètre fixe pour toutes les générations de Land Cruiser.',
  )

  return (
    <>
      <PageBanner
        breadcrumb="PRESTATIONS & TARIFS"
        title="FORFAITS & TARIFS ATELIER"
        description="Taux horaires transparents, intervalles d’entretien aux spécifications constructeur et forfaits expédition à périmètre fixe pour toutes les générations de Land Cruiser."
      >
        <div className="grid grid-cols-1 gap-3 border-t border-charcoal-border pt-4 sm:grid-cols-3">
          {workshopRates.map((rate) => (
            <div
              key={rate.label}
              className="flex flex-col gap-1 rounded border border-charcoal-border bg-charcoal-elevated p-4"
            >
              <span className="font-mono text-label-sm uppercase text-charcoal-muted">{rate.label}</span>
              <span className="font-headline text-headline-sm whitespace-normal uppercase tabular-nums text-on-charcoal">
                {rate.value}
              </span>
            </div>
          ))}
        </div>
      </PageBanner>

      <PackagesSection />
      <SpecializedWork />
      <SeriesMatrix />
      <CtaBanner
        title="BESOIN D’UN DEVIS DÉTAILLÉ ?"
        description="Communiquez-nous le code châssis et vos objectifs. Nous établissons un chiffrage pièces et main-d’œuvre transparent avant de prendre les clés."
      />
    </>
  )
}
