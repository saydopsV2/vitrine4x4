import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Container } from '../ui/Container'
import { Logo } from '../ui/Logo'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'
import { isNavItemActive, navigation } from '../../data/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal-border bg-charcoal">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Logo compactOnMobile />

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 lg:flex lg:gap-8">
          {navigation.map((item) => {
            const active = isNavItemActive(item.to, pathname, hash)

            return (
              <NavLink
                key={item.label}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'border-b-2 pb-1 font-body text-label-md tracking-wider uppercase transition-colors',
                  active
                    ? 'border-terracotta text-on-charcoal'
                    : 'border-transparent text-charcoal-muted hover:text-on-charcoal',
                )}
              >
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:block">
            <Button to="/#contact" size="sm">
              Prendre rendez-vous
            </Button>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded border border-charcoal-border bg-charcoal-elevated text-on-charcoal transition-colors hover:border-terracotta lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-navigation" className="border-t border-charcoal-border lg:hidden">
          <Container className="flex flex-col py-3">
            {navigation.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="border-b border-charcoal-border/60 py-3 font-body text-label-md tracking-wider text-charcoal-muted uppercase transition-colors last:border-b-0 hover:text-on-charcoal"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button to="/#contact" fullWidth className="mt-4 mb-1" onClick={() => setOpen(false)}>
              Prendre rendez-vous
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  )
}
