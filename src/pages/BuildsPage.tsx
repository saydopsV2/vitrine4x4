import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageBanner } from '../components/ui/PageBanner'
import { Badge } from '../components/ui/Badge'
import { CtaBanner } from '../components/ui/CtaBanner'
import { Spotlight } from '../components/builds/Spotlight'
import { BuildGallery } from '../components/builds/BuildGallery'
import { builds, type Build } from '../data/builds'

const DEFAULT_BUILD = builds[0]

export function BuildsPage() {
  usePageMeta(
    "Réalisations  Weld n' Rust 4X4",
    'Restaurations complètes, swaps diesel et véhicules d’expédition longue distance montés aux normes OEM.',
  )

  const [searchParams] = useSearchParams()
  const requestedId = searchParams.get('build')
  const [selected, setSelected] = useState<Build>(
    () => builds.find((build) => build.id === requestedId) ?? DEFAULT_BUILD,
  )
  const spotlightRef = useRef<HTMLElement>(null)

  function inspect(build: Build) {
    setSelected(build)
    requestAnimationFrame(() => {
      spotlightRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <>
      <PageBanner
        breadcrumb="RÉALISATIONS"
        title="RÉALISATIONS & VÉHICULES À LA UNE"
        description="Restaurations complètes, conversions diesel et véhicules d’expédition longue distance construits aux normes OEM Toyota."
      >
        <div className="flex flex-wrap items-center gap-3">
          <Badge className="px-3 py-1.5 tracking-wider tabular-nums">
            {builds.length} RÉALISATIONS TERMINÉES
          </Badge>
        </div>
      </PageBanner>

      <Spotlight build={selected} spotlightRef={spotlightRef} />
      <BuildGallery selectedId={selected.id} onInspect={inspect} />
      <CtaBanner
        title="VOUS PRÉPAREZ VOTRE PROPRE LAND CRUISER ?"
        description="Confiez-nous votre véhicule donneur ou laissez-nous trouver un châssis sain. Chaque restauration et préparation overland est dimensionnée selon vos objectifs de voyage."
      />
    </>
  )
}
