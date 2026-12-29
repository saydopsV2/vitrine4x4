import type { ReactNode } from 'react'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

interface RootLayoutProps {
  children: ReactNode
}

export function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-charcoal text-on-charcoal">
      <a
        href="#main"
        className="sr-only rounded bg-terracotta px-4 py-2 font-headline text-label-lg text-on-terracotta uppercase focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60]"
      >
        Aller au contenu
      </a>

      <SiteHeader />

      <main id="main" className="flex-1">
        {children}
      </main>

      <SiteFooter />
    </div>
  )
}
