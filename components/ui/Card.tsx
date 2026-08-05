'use client'

import { forwardRef, HTMLAttributes, useState, MouseEvent } from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Visual variant. 'elevated' has stronger shadow, 'bordered' has hairline border.
   */
  variant?: 'default' | 'elevated' | 'bordered'
  /**
   * Enable cursor-tracked spotlight effect on hover.
   */
  spotlight?: boolean
  /**
   * Enable animated gradient border on hover.
   */
  gradientBorder?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', spotlight, gradientBorder, children, onMouseMove, ...props }, ref) => {
    const [mousePos, setMousePos] = useState({ x: 50, y: 0 })

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
      if (spotlight) {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = ((e.clientX - rect.left) / rect.width) * 100
        const y = ((e.clientY - rect.top) / rect.height) * 100
        setMousePos({ x, y })
      }
      onMouseMove?.(e)
    }

    return (
      <div
        ref={ref}
        className={cn(
          'group relative rounded-lg transition-all duration-300',
          'bg-surface-raised border border-border-subtle',
          'surface-sheen',
          {
            'shadow-soft hover:shadow-medium': variant === 'default',
            'shadow-medium hover:shadow-strong': variant === 'elevated',
            'border-border-strong': variant === 'bordered',
          },
          spotlight && 'spotlight',
          gradientBorder && 'border-gradient',
          className
        )}
        style={
          spotlight
            ? ({
                '--mx': `${mousePos.x}%`,
                '--my': `${mousePos.y}%`,
              } as React.CSSProperties)
            : undefined
        }
        onMouseMove={handleMouseMove}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'
