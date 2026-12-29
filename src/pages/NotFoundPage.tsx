import { Container } from '../components/ui/Container'
import { Button } from '../components/ui/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta("Page introuvable  Weld n' Rust 4X4")

  return (
    <section className="bg-charcoal py-24 text-on-charcoal lg:py-32">
      <Container className="flex max-w-3xl flex-col items-start gap-6">
        <span className="font-mono text-label-sm tracking-widest text-terracotta uppercase">ERREUR 404</span>
        <h1 className="font-headline text-display-lg-mobile uppercase md:text-display-lg">CETTE PISTE NE MÈNE NULLE PART.</h1>
        <p className="font-body text-body-lg text-pretty text-charcoal-muted">
          La page demandée a été déplacée ou n’a jamais existé. Revenez à l’atelier et choisissez une piste qui existe.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button to="/">Retour à l’accueil</Button>
          <Button to="/builds" variant="secondary">
            Voir nos réalisations
          </Button>
        </div>
      </Container>
    </section>
  )
}
