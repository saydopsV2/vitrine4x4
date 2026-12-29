import { usePageMeta } from '../hooks/usePageMeta'
import { Hero } from '../components/home/Hero'
import { CredibilityStrip } from '../components/home/CredibilityStrip'
import { HomeServices } from '../components/home/HomeServices'
import { HomeBuilds } from '../components/home/HomeBuilds'
import { WorkshopSection } from '../components/home/WorkshopSection'
import { ContactSection } from '../components/home/ContactSection'

export function HomePage() {
  usePageMeta(
    "Weld n' Rust 4X4  Spécialiste indépendant Toyota Land Cruiser",
    'Entretien dédié, restauration complète et préparation overland pour toutes les générations de Toyota Land Cruiser.',
  )

  return (
    <>
      <Hero />
      <CredibilityStrip />
      <HomeServices />
      <HomeBuilds />
      <WorkshopSection />
      <ContactSection />
    </>
  )
}
