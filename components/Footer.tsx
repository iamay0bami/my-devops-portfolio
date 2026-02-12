'use client'

import { Github, Linkedin, Mail, Twitter } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Logo */}
          <div className="font-mono font-bold text-xl text-slate-900 dark:text-white">
            <span className="text-teal-600">{'<'}</span>
            AA
            <span className="text-teal-600">{'/>'}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-6">
            <a
              href="https://github.com/iamay0bami"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/in/ayobamiagboola"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/iamay0bami"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://hashnode.com/@iamay0bami"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="Hashnode"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M6.75 2h10.5A4.75 4.75 0 0122 6.75v10.5A4.75 4.75 0 0117.25 22H6.75A4.75 4.75 0 012 17.25V6.75A4.75 4.75 0 016.75 2zM12 6a6 6 0 100 12 6 6 0 000-12zm0 2a4 4 0 110 8 4 4 0 010-8z"/>
              </svg>
            </a>
            <a
              href="mailto:ayobamiagboola2004@gmail.com"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-500 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-slate-600 dark:text-slate-400">
            © {currentYear} Ayobami Agboola. All rights reserved.
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-700 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Built with <span className="text-teal-600 dark:text-teal-500">Next.js</span>,{' '}
            <span className="text-teal-600 dark:text-teal-500">Tailwind CSS</span>, and{' '}
            <span className="text-teal-600 dark:text-teal-500">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
