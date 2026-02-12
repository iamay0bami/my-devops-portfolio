'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Download, FileText } from 'lucide-react'

export function Resume() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="resume" ref={ref} className="py-20 sm:py-32 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-teal-100 dark:bg-teal-900/30 rounded-full mb-6">
            <FileText className="w-10 h-10 text-teal-600 dark:text-teal-500" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Resume
          </h2>
          
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            Download my complete resume to learn more about my experience, skills, and education.
          </p>
          
          <motion.a
            href="/Ayobami_Agboola_Resume.pdf"
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume (PDF)</span>
          </motion.a>
          
          <p className="mt-6 text-sm text-slate-500 dark:text-slate-400 font-mono">
            Last updated: February 2026
          </p>
        </motion.div>
      </div>
    </section>
  )
}
