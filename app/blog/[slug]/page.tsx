import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

// This would typically fetch from a CMS or parse markdown files
const blogPosts: Record<string, any> = {
  'kubernetes-monitoring-prometheus-grafana': {
    title: 'Complete Guide to Kubernetes Monitoring with Prometheus and Grafana',
    date: '2026-02-10',
    readTime: '8 min',
    tags: ['Kubernetes', 'Prometheus', 'Grafana', 'Monitoring'],
    content: `
This is a placeholder for the blog post content. In a production environment, you would:

1. Store blog posts as Markdown files in a \`content/blog\` directory
2. Use a library like \`gray-matter\` to parse frontmatter
3. Use \`remark\` or \`MDX\` to render the markdown content
4. Or integrate with a headless CMS like Contentful, Sanity, or Strapi

## Setting Up Prometheus

Prometheus is a powerful monitoring system that collects metrics from your Kubernetes cluster...

## Configuring Grafana

Grafana provides beautiful dashboards for visualizing your Prometheus metrics...

## Best Practices

- Use namespace selectors
- Set up alerting rules
- Create custom dashboards
- Monitor resource usage
    `,
  },
  'terraform-azure-best-practices': {
    title: 'Terraform Best Practices for Azure Infrastructure',
    date: '2026-02-05',
    readTime: '10 min',
    tags: ['Terraform', 'Azure', 'IaC', 'Best Practices'],
    content: 'Content for Terraform best practices...',
  },
  'gitops-argocd-deployment': {
    title: 'Implementing GitOps with ArgoCD: A Practical Guide',
    date: '2026-01-28',
    readTime: '12 min',
    tags: ['GitOps', 'ArgoCD', 'Kubernetes', 'CI/CD'],
    content: 'Content for GitOps with ArgoCD...',
  },
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts[params.slug]
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  return {
    title: `${post.title} | Ayobami Agboola`,
    description: post.content.substring(0, 160),
    openGraph: {
      title: post.title,
      description: post.content.substring(0, 160),
      type: 'article',
      publishedTime: post.date,
    },
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen pt-24 pb-16">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center space-x-2 text-teal-600 dark:text-teal-500 hover:text-teal-700 dark:hover:text-teal-400 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Blog</span>
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-400 mb-6">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </time>
            <span>•</span>
            <span>{post.readTime} read</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag: string) => (
              <span
                key={tag}
                className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-sm font-mono text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-slate-700 dark:text-slate-300 leading-relaxed">
            {post.content}
          </div>
        </div>

        <footer className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700">
          <Link
            href="/blog"
            className="inline-flex items-center space-x-2 text-teal-600 dark:text-teal-500 hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all posts</span>
          </Link>
        </footer>
      </article>
    </main>
  )
}
