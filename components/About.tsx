'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

export function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="py-20 sm:py-32 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-8">
            About
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Profile Picture */}
            <div className="flex flex-col items-center md:items-start">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="relative w-64 h-64 sm:w-72 sm:h-72 mb-6"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl rotate-6"></div>
                <div className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl">
                  <Image
                    src="/profile.png"
                    alt="Ayobami Agboola"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-center md:text-left"
              >
                <p className="text-lg font-semibold text-slate-900 dark:text-white">Ayobami Agboola</p>
                <p className="text-sm text-teal-600 dark:text-teal-500">DevOps Engineer</p>
              </motion.div>
            </div>

            <div>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                DevOps Engineer with <span className="font-semibold text-teal-600 dark:text-teal-500">3 years of experience</span> architecting and operating production-grade, cloud-native environments.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                Specialized in <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Kubernetes</span> orchestration and Infrastructure as Code (<span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Terraform</span>, <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Ansible</span>) to deliver &quot;one-click&quot; deployment solutions.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Proven track record in implementing GitOps workflows with <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">ArgoCD</span> and full-stack observability using <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Prometheus</span> and <span className="font-mono text-sm bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded">Grafana</span>, ensuring high availability and system transparency from the networking layer to the application.
              </p>
            </div>

            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="p-6 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <h3 className="font-mono text-teal-600 dark:text-teal-500 mb-2">Currently</h3>
                <p className="text-slate-900 dark:text-white font-semibold">DevOps Engineer @ Leadway Assurance</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">November 2025 - Present</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="p-6 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <h3 className="font-mono text-teal-600 dark:text-teal-500 mb-2">Education</h3>
                <p className="text-slate-900 dark:text-white font-semibold">B.Eng. Computer Engineering</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Bells University of Technology</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">First-Class Honours • GPA: 4.54</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="p-6 bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700"
              >
                <h3 className="font-mono text-teal-600 dark:text-teal-500 mb-2">Location</h3>
                <p className="text-slate-900 dark:text-white">Owode, Ogun, Nigeria</p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}