'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { DURATION, EASING } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const OFFSET: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
  left: { x: 20, y: 0 },
  right: { x: -20, y: 0 },
  none: { x: 0, y: 0 },
}

export interface RevealProps {
  children: ReactNode
  className?: string
  /** Direction the element travels from. */
  direction?: Direction
  /** Seconds to wait before animating. */
  delay?: number
  /** Seconds the animation runs. */
  duration?: number
  /** Viewport margin passed to whileInView. */
  margin?: string
  /** Render as a different element (default: div). */
  as?: 'div' | 'section' | 'article' | 'li' | 'span'
}

/**
 * Scroll-triggered reveal wrapper.
 *
 * Replaces the repeated useRef + useInView + motion.div boilerplate that was
 * duplicated across every section. Respects prefers-reduced-motion by
 * rendering content immediately with no transform.
 */
export function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = DURATION.base,
  margin = '-80px',
  as = 'div',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion()
  const offset = OFFSET[direction]

  const variants: Variants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, x: offset.x, y: offset.y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration, delay, ease: EASING.easeOut },
    },
  }

  const MotionTag = motion[as]

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      variants={variants}
    >
      {children}
    </MotionTag>
  )
}
