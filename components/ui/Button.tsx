import { forwardRef, ButtonHTMLAttributes, AnchorHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-300 ease-out-ease-out disabled:pointer-events-none disabled:opacity-50'

const variants = {
  primary:
    'bg-accent text-accent-foreground hover:bg-accent-hover shadow-soft hover:shadow-glow-accent hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-surface-raised text-foreground border border-border-subtle hover:border-border-strong hover:bg-surface shadow-subtle hover:shadow-soft',
  outline:
    'bg-transparent text-accent border border-accent/40 hover:border-accent hover:bg-accent-muted',
  ghost:
    'bg-transparent text-foreground-muted hover:text-accent hover:bg-accent-muted/50',
}

const sizes = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-13 px-7 py-3.5 text-base',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  )
)
Button.displayName = 'Button'

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

/**
 * Anchor styled identically to Button, for navigation and downloads.
 */
export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => (
    <a
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    />
  )
)
ButtonLink.displayName = 'ButtonLink'
