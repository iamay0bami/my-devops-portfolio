import { Metadata } from 'next'
import { BlogList } from '@/components/blog/BlogList'

export const metadata: Metadata = {
  title: 'Blog | Ayobami Agboola',
  description: 'Technical articles and insights on DevOps, Kubernetes, Infrastructure as Code, and cloud-native technologies.',
  openGraph: {
    title: 'Blog | Ayobami Agboola',
    description: 'Technical articles and insights on DevOps, Kubernetes, Infrastructure as Code, and cloud-native technologies.',
  },
}

export default function BlogPage() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Blog
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
            Technical articles, tutorials, and insights on DevOps practices, cloud infrastructure, and automation.
          </p>
        </div>
        
        <BlogList />
      </div>
    </main>
  )
}
