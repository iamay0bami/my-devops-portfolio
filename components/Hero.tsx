'use client'

import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-slate-900">
      {/* Blueprint Background Pattern */}
      <div className="absolute inset-0 blueprint-pattern opacity-50" />
      
      {/* Animated Pipeline Background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute top-1/2 left-0 w-full h-1 opacity-20" viewBox="0 0 1000 2">
          <motion.line
            x1="0"
            y1="1"
            x2="1000"
            y2="1"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="10,10"
            className="text-teal-600"
            animate={{
              strokeDashoffset: [0, -20],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-mono text-teal-600 dark:text-teal-500 text-sm sm:text-base mb-4"
          >
            $ whoami
          </motion.p>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Ayobami Agboola
          </motion.h1>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-600 dark:text-slate-300 mb-6"
          >
            DevOps Engineer
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12"
          >
            Designing automated, observable, cloud-native systems.
          </motion.p>

          {/* Pipeline Visual - Mobile Responsive */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mb-12"
          >
            {/* Desktop Pipeline */}
            <div className="hidden md:flex items-center justify-center space-x-4 font-mono text-sm">
              {['Code', 'Build', 'Test', 'Deploy', 'Monitor'].map((step, index) => (
                <div key={step} className="flex items-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.4,
                    }}
                    className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  >
                    {step}
                  </motion.div>
                  {index < 4 && (
                    <svg className="w-8 h-4 mx-2 text-teal-600" viewBox="0 0 32 16">
                      <motion.path
                        d="M0 8 L32 8"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="4,4"
                        animate={{
                          strokeDashoffset: [0, -8],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <path d="M24 4 L32 8 L24 12" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Pipeline - Compact Version */}
            <div className="md:hidden flex flex-col items-center space-y-3 font-mono text-xs">
              <div className="flex items-center space-x-2">
                {['Code', 'Build', 'Test'].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.4,
                      }}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      {step}
                    </motion.div>
                    {index < 2 && (
                      <svg className="w-6 h-3 mx-1 text-teal-600" viewBox="0 0 24 12">
                        <motion.path
                          d="M0 6 L24 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="3,3"
                          animate={{
                            strokeDashoffset: [0, -6],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        <path d="M18 3 L24 6 L18 9" stroke="currentColor" strokeWidth="2" fill="none" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex items-center space-x-2">
                {['Deploy', 'Monitor'].map((step, index) => (
                  <div key={step} className="flex items-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: (index + 3) * 0.4,
                      }}
                      className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      {step}
                    </motion.div>
                    {index < 1 && (
                      <svg className="w-6 h-3 mx-1 text-teal-600" viewBox="0 0 24 12">
                        <motion.path
                          d="M0 6 L24 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="3,3"
                          animate={{
                            strokeDashoffset: [0, -6],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                        <path d="M18 3 L24 6 L18 9" stroke="currentColor" strokeWidth="2" fill="none" />
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a
              href="#about"
              className="inline-flex items-center space-x-2 text-teal-600 dark:text-teal-500 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              <span className="font-medium">Explore</span>
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
