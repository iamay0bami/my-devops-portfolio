'use client'

import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown, Mail } from 'lucide-react'
import { EASING } from '@/lib/motion'
import { ButtonLink } from '@/components/ui/Button'

const PIPELINE_STAGES = ['Code', 'Build', 'Test', 'Deploy', 'Monitor'] as const
const PROMPT = 'whoami'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()

  // Parallax: content drifts up and fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <Backdrop reduced={!!shouldReduceMotion} />

      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto max-w-4xl px-4 pt-20 text-center sm:px-6 lg:px-8"
      >
        <TerminalPrompt reduced={!!shouldReduceMotion} />

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7, ease: EASING.easeOut }}
          className="mt-6 text-6xl font-bold tracking-tight text-foreground"
        >
          Ayobami Agboola
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: EASING.easeOut }}
          className="mt-4 text-2xl font-medium text-foreground-muted sm:text-3xl"
        >
          DevOps Engineer
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: EASING.easeOut }}
          className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-foreground-subtle"
        >
          Designing automated, observable, cloud-native systems.
        </motion.p>

        <Pipeline reduced={!!shouldReduceMotion} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6, ease: EASING.easeOut }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <ButtonLink href="#projects" size="lg">
            View Projects
          </ButtonLink>
          <ButtonLink href="#contact" variant="secondary" size="lg">
            <Mail className="h-4 w-4" />
            Get in touch
          </ButtonLink>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-foreground-subtle transition-colors hover:text-accent"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <motion.span
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  )
}

/**
 * Layered background: aurora mesh gradient beneath a masked blueprint grid.
 * The aurora is a slow CSS animation (compositor-only transform/opacity), so
 * it costs far less than the old per-element JS loops.
 */
function Backdrop({ reduced }: { reduced: boolean }) {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className={`absolute left-1/2 top-1/3 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--glow)/0.22),transparent_62%)] blur-3xl ${
            reduced ? 'opacity-60' : 'animate-aurora'
          }`}
          style={{ transform: 'translate(-50%, -50%)' }}
        />
        <div
          className={`absolute left-[68%] top-[62%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_center,hsl(var(--accent-2)/0.14),transparent_62%)] blur-3xl ${
            reduced ? 'opacity-50' : 'animate-aurora'
          }`}
          style={{
            transform: 'translate(-50%, -50%)',
            animationDelay: '-7s',
            animationDuration: '26s',
          }}
        />
      </div>

      <div className="absolute inset-0 blueprint-grid mask-radial-fade" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  )
}

/**
 * Types out `$ whoami` once, then rests with a blinking caret.
 * This is the only sustained motion in the hero.
 */
function TerminalPrompt({ reduced }: { reduced: boolean }) {
  const [typed, setTyped] = useState(reduced ? PROMPT : '')

  useEffect(() => {
    if (reduced) return
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setTyped(PROMPT.slice(0, index))
      if (index >= PROMPT.length) clearInterval(timer)
    }, 90)
    return () => clearInterval(timer)
  }, [reduced])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface/60 px-3 py-1.5 font-mono text-sm backdrop-blur-sm"
    >
      <span className="text-accent">$</span>
      <span className="text-foreground-muted">{typed}</span>
      <motion.span
        animate={reduced ? undefined : { opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1.1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        className="inline-block h-4 w-[2px] bg-accent"
      />
    </motion.div>
  )
}

/**
 * Single responsive pipeline. Wraps on small screens instead of duplicating
 * the whole block for desktop and mobile as the previous version did.
 * Connectors draw in once on mount and then settle — no infinite loops.
 */
function Pipeline({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="mt-12 flex flex-wrap items-center justify-center gap-y-3 font-mono text-xs sm:text-sm"
    >
      {PIPELINE_STAGES.map((stage, index) => (
        <div key={stage} className="flex items-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.55 + index * 0.09,
              duration: 0.45,
              ease: EASING.easeOut,
            }}
            className="rounded-sm border border-border-subtle bg-surface-raised/80 px-3 py-1.5 text-foreground-muted shadow-subtle backdrop-blur-sm transition-colors duration-300 hover:border-accent/50 hover:text-accent sm:px-4 sm:py-2"
          >
            {stage}
          </motion.span>

          {index < PIPELINE_STAGES.length - 1 && (
            <svg
              className="mx-1.5 h-3 w-6 text-accent/70 sm:mx-2 sm:w-8"
              viewBox="0 0 32 12"
              aria-hidden="true"
            >
              <motion.path
                d="M0 6 L26 6"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                initial={{ pathLength: reduced ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  delay: 0.7 + index * 0.09,
                  duration: 0.4,
                  ease: EASING.easeOut,
                }}
              />
              <motion.path
                d="M22 2 L28 6 L22 10"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ opacity: reduced ? 1 : 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95 + index * 0.09, duration: 0.3 }}
              />
            </svg>
          )}
        </div>
      ))}
    </motion.div>
  )
}
