import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Container } from './Container'

interface PageBannerProps {
  breadcrumb: string
  title: string
  description: string
  children?: ReactNode
}

export function PageBanner({ breadcrumb, title, description, children }: PageBannerProps) {
  return (
    <section className="border-b border-charcoal-border bg-charcoal py-16 text-on-charcoal lg:py-20">
      <Container className="flex flex-col gap-8">
        <nav aria-label="Fil d’Ariane" className="flex flex-col gap-4">
          <div className="flex items-center gap-2 font-mono text-label-sm tracking-wider text-charcoal-muted uppercase">
            <Link to="/" className="transition-colors hover:text-on-charcoal">
              ACCUEIL
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-on-charcoal">{breadcrumb}</span>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="max-w-3xl font-headline text-display-lg-mobile uppercase tracking-tight text-balance text-on-charcoal md:text-display-lg">
              {title}
            </h1>
            <p className="max-w-3xl font-body text-body-lg text-pretty text-charcoal-muted">{description}</p>
          </div>
        </nav>

        {children}
      </Container>
    </section>
  )
}
