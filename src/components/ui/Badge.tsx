import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeTone = 'olive' | 'charcoal' | 'terracotta' | 'outline'

const TONES: Record<BadgeTone, string> = {
  olive: 'bg-olive-drab text-on-olive-drab',
  charcoal: 'bg-charcoal text-on-charcoal',
  terracotta: 'bg-terracotta text-on-terracotta',
  outline: 'border border-charcoal-border bg-charcoal text-charcoal-muted',
}

interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}

export function Badge({ children, tone = 'olive', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2.5 py-1 font-mono text-label-sm uppercase whitespace-nowrap',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
