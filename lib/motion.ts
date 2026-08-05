'use client'

import { Variants } from 'framer-motion'

/**
 * Shared animation variants and motion helpers.
 * Import these to keep animation timing consistent across the portfolio.
 */

// Standard easing curves
export const EASING = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
}

// Standard durations (in seconds)
export const DURATION = {
  fast: 0.3,
  base: 0.5,
  slow: 0.8,
}

/**
 * Fade in from opacity 0 to 1
 */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: {
      duration: DURATION.base,
      ease: EASING.easeOut,
    }
  },
}

/**
 * Slide up from below with fade
 */
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASING.easeOut,
    },
  },
}

/**
 * Slide down from above with fade
 */
export const slideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASING.easeOut,
    },
  },
}

/**
 * Scale in with fade (subtle)
 */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATION.base,
      ease: EASING.easeOut,
    },
  },
}

/**
 * Stagger children with a small delay between each
 */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

/**
 * Helper to create a staggered item that pairs with staggerContainer
 */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: DURATION.base,
      ease: EASING.easeOut,
    },
  },
}

/**
 * Draw-in animation for SVG paths (expects strokeDasharray/offset to be set)
 */
export const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 1.2, ease: EASING.easeOut },
      opacity: { duration: 0.3 },
    },
  },
}
