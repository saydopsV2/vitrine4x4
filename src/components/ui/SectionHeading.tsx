import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  /** `display` for landing sections, `headline` for inner pages. */
  size?: 'display' | 'headline'
  tone?: 'onCharcoal' | 'onSand'
  className?: string
  /** Optional CTA rendered under the description. */
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  size = 'display',
  tone = 'onCharcoal',
  className,
  children,
}: SectionHeadingProps) {
  const isSand = tone === 'onSand'

  return (
    <div className={cn('flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between', className)}>
      <div className="flex max-w-2xl flex-col gap-3">
        <span
          className={cn(
            'font-mono text-label-sm tracking-widest uppercase',
            isSand ? 'text-terracotta-hover' : 'text-charcoal-muted',
          )}
        >
          {eyebrow}
        </span>
        <h2
          className={cn(
            'font-headline uppercase text-balance',
            isSand ? 'text-on-sand' : 'text-on-charcoal',
            size === 'display'
              ? 'text-headline-lg-mobile md:text-display-lg'
              : 'text-headline-lg-mobile md:text-headline-lg',
          )}
        >
          {title}
        </h2>
      </div>

      {description || children ? (
        <div className="flex max-w-md flex-col gap-4">
          {description ? (
            <p className={cn('font-body text-body-md text-pretty', isSand ? 'text-sand-muted' : 'text-charcoal-muted')}>
              {description}
            </p>
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  )
}
