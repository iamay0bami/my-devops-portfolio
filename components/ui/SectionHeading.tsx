import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

export interface SectionHeadingProps {
  /** Small mono label rendered above the title, e.g. "02 / Skills". */
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

/**
 * Consistent section header: mono eyebrow with accent rule, display title,
 * optional lead paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal
      className={cn(
        'mb-12 sm:mb-16',
        centered && 'flex flex-col items-center text-center',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-4 flex items-center gap-3',
            centered && 'justify-center'
          )}
        >
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-4xl font-bold text-foreground sm:text-5xl">{title}</h2>

      {description && (
        <p
          className={cn(
            'mt-4 max-w-2xl text-lg leading-relaxed text-foreground-muted',
            centered && 'mx-auto'
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
