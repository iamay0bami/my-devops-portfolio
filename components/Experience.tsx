'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase } from 'lucide-react'

const experiences = [
  {
    title: 'DevOps Engineer',
    company: 'Leadway Assurance',
    location: 'Surulere, Lagos',
    period: 'November 2025 - Present',
    responsibilities: [
      'Engineered and maintained automated CI/CD pipelines using Azure DevOps to streamline deployment across multiple environments',
      'Enhanced system transparency by implementing monitoring solutions (Grafana, OpenTelemetry) reducing incident response time',
      'Managed remote server environments performing deep-dive log analysis to resolve API connectivity issues',
      'Provided technical bridge for development team with insights into hardware visibility and performance metrics',
    ],
    tech: ['Azure', 'Azure DevOps', 'Grafana', 'OpenTelemetry', 'Bash', 'Python', 'PowerShell'],
  },
  {
    title: 'Junior IT Operations Intern',
    company: 'ConSol Limited',
    location: 'Oshodi/Isolo, Lagos State',
    period: 'August 2025 - October 2025',
    responsibilities: [
      'Provided front-line support and incident triage for Information Systems operations',
      'Assisted with telecom systems administration (Altigen, Issabel) including user provisioning and call routing',
      'Performed Linux server tasks including log checks, service restarts, and package updates',
      'Contributed to knowledge-base articles for telecom and server troubleshooting procedures',
    ],
    tech: ['Linux', 'Telecom Systems', 'Incident Management', 'Documentation'],
  },
  {
    title: 'System Support Engineer',
    company: 'Blueprint Business Technologies',
    location: 'Ikoyi, Lagos State',
    period: 'April 2024 - August 2024',
    responsibilities: [
      'Provided system support and server administration maintaining operational efficiency',
      'Troubleshot hardware and software issues through ticketing process',
      'Setup and configured workstations collaborating with IT teams to resolve incidents',
      'Gained hands-on experience with VMware ESXi and Dell PowerEdge servers',
    ],
    tech: ['VMware ESXi', 'Dell PowerEdge', 'Windows Server', 'Ticketing Systems'],
  },
  {
    title: 'Information Technology Help Desk',
    company: 'ConSol Limited',
    location: 'Oshodi/Isolo, Lagos State',
    period: 'July 2023 - October 2023',
    responsibilities: [
      'Managed full lifecycle of technical incidents diagnosing hardware and OS failures to minimize downtime',
      'Administered Identity and Access Management via Active Directory ensuring secure endpoint configuration',
      'Developed centralized knowledge base reducing resolution time for recurring issues',
      'Streamlined handover process through comprehensive troubleshooting documentation',
    ],
    tech: ['Active Directory', 'Windows', 'Help Desk', 'Documentation'],
  },
]

function ExperienceCard({ experience, index }: { experience: typeof experiences[0], index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative pl-8 pb-12 border-l-2 border-slate-300 dark:border-slate-700 last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 -translate-x-[9px] w-4 h-4 rounded-full bg-teal-600 dark:bg-teal-500 border-4 border-white dark:border-slate-900" />
      
      {/* Icon */}
      <div className="absolute left-0 top-8 -translate-x-[17px] p-2 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-300 dark:border-slate-700">
        <Briefcase className="w-4 h-4 text-teal-600 dark:text-teal-500" />
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-6 border border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              {experience.title}
            </h3>
            <p className="text-lg text-teal-600 dark:text-teal-500 font-semibold">
              {experience.company}
            </p>
          </div>
          <span className="font-mono text-sm text-slate-600 dark:text-slate-400 mt-2 sm:mt-0">
            {experience.period}
          </span>
        </div>
        
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          {experience.location}
        </p>

        <ul className="space-y-2 mb-4">
          {experience.responsibilities.map((responsibility, idx) => (
            <li key={idx} className="flex items-start space-x-2 text-slate-700 dark:text-slate-300">
              <span className="text-teal-600 dark:text-teal-500 mt-1.5">•</span>
              <span className="text-sm leading-relaxed">{responsibility}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {experience.tech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-white dark:bg-slate-900 text-xs font-mono text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="experience" ref={ref} className="py-20 sm:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-12">
            Experience
          </h2>
          
          <div className="max-w-4xl">
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} experience={experience} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
