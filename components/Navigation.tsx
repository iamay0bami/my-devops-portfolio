'use client'

import { useState, useEffect, useCallback } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun, Menu, X } from 'lucide-react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion'
import { EASING } from '@/lib/motion'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Blog', href: '/blog', id: null },
  { name: 'Contact', href: '#contact', id: 'contact' },
]

const sectionIds = navItems
  .map((item) => item.id)
  .filter((id): id is string => id !== null)

export function Navigation() {
  const [mounted, setMounted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [condensed, setCondensed] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const { resolvedTheme, setTheme } = useTheme()

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 40,
    restDelta: 0.001,
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  // Condense the header once the user leaves the top of the page.
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setCondensed(value > 0.01)
  })

  // Track which section is currently in view for the sliding indicator.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith('#')) return
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        setMobileMenuOpen(false)
      }
    },
    []
  )

  const isDark = resolvedTheme === 'dark'

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-ease-out',
          condensed
            ? 'border-b border-border-subtle bg-background/75 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              'flex items-center justify-between transition-all duration-500 ease-out-ease-out',
              condensed ? 'h-14' : 'h-20'
            )}
          >
            {/* Logo */}
            <a
              href="/"
              className="group font-mono text-xl font-bold text-foreground"
              aria-label="Home"
            >
              <span className="text-accent transition-transform duration-300 group-hover:-translate-x-0.5 inline-block">
                {'<'}
              </span>
              AA
              <span className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 inline-block">
                {'/>'}
              </span>
            </a>

            {/* Desktop nav with sliding active pill */}
            <nav
              className="hidden items-center gap-1 md:flex"
              aria-label="Main navigation"
            >
              {navItems.map((item) => {
                const isActive = item.id !== null && item.id === activeSection
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-300',
                      isActive
                        ? 'text-accent'
                        : 'text-foreground-muted hover:text-foreground'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-sm bg-accent-muted"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 30,
                        }}
                      />
                    )}
                    {item.name}
                  </a>
                )
              })}

              <ThemeToggle
                mounted={mounted}
                isDark={isDark}
                onToggle={() => setTheme(isDark ? 'light' : 'dark')}
                className="ml-3"
              />
            </nav>

            {/* Mobile controls */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle
                mounted={mounted}
                isDark={isDark}
                onToggle={() => setTheme(isDark ? 'light' : 'dark')}
              />
              <button
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="rounded-sm p-2 text-foreground transition-colors hover:bg-surface"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scroll progress rail */}
        <motion.div
          className="h-px origin-left bg-gradient-to-r from-accent via-accent to-accent2"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      {/* Full-screen mobile overlay with staggered items */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="absolute inset-0 blueprint-grid mask-radial-fade opacity-40" />

            <nav
              className="relative flex h-full flex-col justify-center gap-2 px-8"
              aria-label="Mobile navigation"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    delay: 0.06 + index * 0.05,
                    duration: 0.4,
                    ease: EASING.easeOut,
                  }}
                  className="group flex items-baseline gap-4 py-3 text-3xl font-semibold text-foreground transition-colors hover:text-accent"
                >
                  <span className="font-mono text-sm text-accent/70">
                    0{index + 1}
                  </span>
                  {item.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ThemeToggle({
  mounted,
  isDark,
  onToggle,
  className,
}: {
  mounted: boolean
  isDark: boolean
  onToggle: () => void
  className?: string
}) {
  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-surface text-foreground-muted transition-all duration-300 hover:border-accent/40 hover:text-accent',
        className
      )}
      aria-label="Toggle theme"
    >
      {/* Render the frame immediately; swap the glyph only after mount so the
          header no longer pops in and shifts layout on load. */}
      {mounted && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'sun' : 'moon'}
            initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.25, ease: EASING.easeOut }}
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" />
            ) : (
              <Moon className="h-[18px] w-[18px]" />
            )}
          </motion.span>
        </AnimatePresence>
      )}
    </button>
  )
}
