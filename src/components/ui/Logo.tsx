import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'
import { site } from '../../data/site'

function TruckMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <rect x="4" y="12" width="24" height="10" rx="1.5" />
      <path d="M8 12V8.5C8 7.67 8.67 7 9.5 7H20L24 12" />
      <circle cx="9.5" cy="22" r="3.2" fill="#181A1B" />
      <circle cx="22.5" cy="22" r="3.2" fill="#181A1B" />
      <path d="M13 15.5H19" />
    </svg>
  )
}

interface LogoProps {
  className?: string
  /** Hides the wordmark on very narrow viewports to keep the header usable. */
  compactOnMobile?: boolean
}

export function Logo({ className, compactOnMobile = false }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn('group flex shrink-0 items-center gap-3 rounded', className)}
      aria-label={`${site.name}  accueil`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded bg-terracotta text-on-terracotta transition-colors group-hover:bg-terracotta-hover">
        <TruckMark className="h-6 w-6" />
      </span>
      <span className={cn('flex-col', compactOnMobile ? 'hidden sm:flex' : 'flex')}>
        <span className="font-headline text-headline-sm leading-none tracking-wider text-on-charcoal uppercase">
          {site.name}
        </span>
        <span className="font-mono text-label-sm tracking-widest text-charcoal-muted uppercase">{site.tagline}</span>
      </span>
    </Link>
  )
}
