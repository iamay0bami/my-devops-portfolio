'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Github, Linkedin, MapPin, Twitter } from 'lucide-react'

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'ayobamiagboola2004@gmail.com',
    href: 'mailto:ayobamiagboola2004@gmail.com',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/iamay0bami',
    href: 'https://github.com/iamay0bami',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/ayobamiagboola',
    href: 'https://linkedin.com/in/ayobamiagboola',
  },
  {
    icon: Twitter,
    label: 'Twitter',
    value: 'x.com/iamay0bami',
    href: 'https://x.com/iamay0bami',
  },
  {
    icon: () => (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M6.75 2h10.5A4.75 4.75 0 0122 6.75v10.5A4.75 4.75 0 0117.25 22H6.75A4.75 4.75 0 012 17.25V6.75A4.75 4.75 0 016.75 2zM12 6a6 6 0 100 12 6 6 0 000-12zm0 2a4 4 0 110 8 4 4 0 010-8z"/>
      </svg>
    ),
    label: 'Hashnode',
    value: 'hashnode.com/@iamay0bami',
    href: 'https://hashnode.com/@iamay0bami',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Owode, Ogun, Nigeria',
    href: null,
  },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4 text-center">
            Get In Touch
          </h2>
          
          <p className="text-lg text-slate-600 dark:text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            I&apos;m always open to discussing new opportunities, collaborations, or just connecting with fellow DevOps enthusiasts.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {contacts.map((contact, index) => {
              const Icon = contact.icon
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  whileHover={contact.href ? { scale: 1.05 } : {}}
                  className={`p-6 bg-slate-50 dark:bg-slate-800/50 rounded-lg border-2 border-slate-200 dark:border-slate-700 ${
                    contact.href ? 'hover:border-teal-500 dark:hover:border-teal-500 cursor-pointer' : ''
                  } transition-all duration-300`}
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-lg">
                      <Icon className="w-6 h-6 text-teal-600 dark:text-teal-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-1">
                        {contact.label}
                      </p>
                      <p className="text-sm font-mono text-slate-900 dark:text-white break-all">
                        {contact.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )

              return contact.href ? (
                <a
                  key={contact.label}
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={contact.label}>{content}</div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Prefer email? Drop me a message:
            </p>
            <motion.a
              href="mailto:ayobamiagboola2004@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg shadow-lg transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}