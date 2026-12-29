import { Link } from 'react-router-dom'
import { Instagram, Youtube } from 'lucide-react'
import { Container } from '../ui/Container'
import { navigation, site } from '../../data/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-charcoal-border bg-charcoal text-on-charcoal">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 lg:flex-row">
        <div className="flex items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded bg-terracotta font-headline text-label-lg text-on-terracotta"
          >
            W
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md tracking-wider text-on-charcoal uppercase">{site.name}</span>
            <span className="font-mono text-label-sm text-charcoal-muted">
              © {site.year} {site.legalName.toUpperCase()}. TOUS DROITS RÉSERVÉS.
            </span>
          </div>
        </div>

        <nav aria-label="Navigation de pied de page" className="flex flex-wrap items-center justify-center gap-6">
          {navigation.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="font-body text-body-sm text-charcoal-muted transition-colors hover:text-on-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={site.socials[0].href}
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded border border-charcoal-border bg-charcoal-elevated text-charcoal-muted transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to={site.socials[1].href}
            aria-label="YouTube"
            className="flex h-9 w-9 items-center justify-center rounded border border-charcoal-border bg-charcoal-elevated text-charcoal-muted transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <Youtube className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </footer>
  )
}
