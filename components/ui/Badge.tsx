import { forwardRef, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'outline' | 'mono'
  size?: 'sm' | 'md'
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'sm', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center rounded-sm border transition-colors duration-200',
          {
            'px-2 py-0.5 text-xs': size === 'sm',
            'px-3 py-1 text-sm': size === 'md',
          },
          {
            'bg-surface border-border-subtle text-foreground-muted hover:border-border-strong':
              variant === 'default',
            'bg-accent-muted border-accent/20 text-accent': variant === 'accent',
            'bg-transparent border-border-strong text-foreground-muted hover:border-accent hover:text-accent':
              variant === 'outline',
            'bg-surface border-border-subtle text-foreground-muted font-mono hover:border-accent/40 hover:text-accent':
              variant === 'mono',
          },
          className
        )}
        {...props}
      />
    )
  }
)

Badge.displayName = 'Badge'
