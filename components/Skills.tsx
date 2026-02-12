'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cloud, GitBranch, Activity, Package, Terminal } from 'lucide-react'

const skillCategories = [
  {
    icon: Cloud,
    title: 'Cloud & Infrastructure',
    skills: ['Microsoft Azure', 'Azure DevOps', 'Terraform', 'Ansible', 'Kubernetes', 'AKS'],
  },
  {
    icon: GitBranch,
    title: 'CI/CD & GitOps',
    skills: ['ArgoCD', 'Jenkins', 'GitHub Actions', 'Azure Pipelines', 'GitOps Workflows'],
  },
  {
    icon: Activity,
    title: 'Observability',
    skills: ['Prometheus', 'Grafana', 'OpenTelemetry', 'Loki', 'Promtail', 'cAdvisor'],
  },
  {
    icon: Package,
    title: 'Containerization',
    skills: ['Docker', 'Docker Compose', 'Kubernetes', 'Helm', 'Container Registries'],
  },
  {
    icon: Terminal,
    title: 'Scripting & Tools',
    skills: ['Bash', 'Python', 'PowerShell', 'Linux', 'Nginx', 'Traefik'],
  },
]

export function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" ref={ref} className="py-20 sm:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-12">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: 'rgb(20, 184, 166)',
                  }}
                  className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-lg border-2 border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                      <Icon className="w-6 h-6 text-teal-600 dark:text-teal-500" />
                    </div>
                    <h3 className="font-semibold text-lg text-slate-900 dark:text-white">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-white dark:bg-slate-900 text-sm font-mono text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-12 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-lg border-2 border-slate-200 dark:border-slate-700"
          >
            <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-4">
              Professional Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Troubleshooting', 'Problem-solving', 'Process Improvement', 'Root Cause Analysis', 'Team Collaboration', 'Technical Documentation'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-white dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
