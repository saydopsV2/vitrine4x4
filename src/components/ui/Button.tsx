import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'outline-sand' | 'surface'
export type ButtonSize = 'sm' | 'md'

const BASE =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded font-headline text-label-lg uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:cursor-not-allowed disabled:opacity-60'

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-terracotta text-on-terracotta hover:bg-terracotta-hover',
  secondary: 'border border-on-charcoal bg-charcoal/60 text-on-charcoal hover:bg-charcoal-elevated',
  'outline-sand': 'border border-on-sand text-on-sand hover:bg-charcoal hover:text-on-charcoal',
  surface: 'border border-charcoal-border bg-charcoal text-on-charcoal hover:border-terracotta',
}

const SIZES: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5',
  md: 'px-7 py-3.5',
}

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
  className?: string
  /** Internal route handled by React Router. */
  to?: string
  /** Plain anchor target (hash, mailto, tel, external). */
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  disabled?: boolean
  'aria-label'?: string
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  className,
  to,
  href,
  type = 'button',
  onClick,
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className)

  const content = (
    <>
      {Icon && iconPosition === 'left' ? <Icon className="h-5 w-5 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
      {Icon && iconPosition === 'right' ? <Icon className="h-5 w-5 shrink-0" aria-hidden="true" /> : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {content}
    </button>
  )
}
