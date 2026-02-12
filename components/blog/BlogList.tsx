'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

// Real blog posts from Hashnode
const blogPosts = [
  {
    slug: 'automated-cicd-infrastructure-apps',
    title: 'Mastering the GitOps Dance: Building Automated CI/CD for Infrastructure and Apps',
    excerpt: 'Learn how to orchestrate infrastructure and application deployments using GitOps principles, creating a seamless CI/CD pipeline.',
    date: '2025-12-15',
    readTime: '12 min',
    tags: ['GitOps', 'CI/CD', 'Infrastructure', 'Automation'],
    url: 'https://ayobamidevops.hashnode.dev/mastering-the-gitops-dance-building-automated-cicd-for-infrastructure-and-apps',
  },
  {
    slug: 'terraform-ansible-cloud-infrastructure',
    title: 'Beyond the Manual Click: Building a One-Touch Cloud Infrastructure with Terraform and Ansible',
    excerpt: 'Complete IaC workflow where Terraform provisions cloud resources and dynamically triggers Ansible playbooks for full automation.',
    date: '2026-01-15',
    readTime: '10 min',
    tags: ['Terraform', 'Ansible', 'IaC', 'Automation'],
    url: 'https://ayobamidevops.hashnode.dev/beyond-the-manual-click-building-a-one-touch-cloud-infrastructure-with-terraform-and-ansible',
  },
  {
    slug: 'devsecops-pipeline-kubernetes',
    title: 'Building an End-to-End DevOps Pipeline: From Code to Kubernetes Monitoring',
    excerpt: 'Robust CI/CD pipeline with Jenkins orchestration, ArgoCD delivery, and comprehensive security scanning with SonarQube and Trivy.',
    date: '2026-01-10',
    readTime: '15 min',
    tags: ['DevSecOps', 'Jenkins', 'ArgoCD', 'Kubernetes'],
    url: 'https://ayobamidevops.hashnode.dev/building-an-end-to-end-devops-pipeline-from-code-to-kubernetes-monitoring',
  },
  {
    slug: 'gitops-aks-deployment',
    title: 'End-to-End GitOps Deployment of a 3-Tier Microservice Voting App on AKS',
    excerpt: 'Full GitOps workflow for deploying a microservice application on Azure Kubernetes Service using Azure DevOps and ArgoCD.',
    date: '2025-12-20',
    readTime: '14 min',
    tags: ['GitOps', 'AKS', 'Azure DevOps', 'ArgoCD'],
    url: 'https://ayobamidevops.hashnode.dev/end-to-end-gitops-deployment-of-a-3-tier-microservice-voting-app-on-aks-using-azure-devops-and-argocd',
  },
  {
    slug: 'fastapi-react-microservices',
    title: 'Deploying a Full-Stack FastAPI + React App with Docker, Prometheus, Grafana, Loki and Nginx',
    excerpt: 'Containerized microservices deployment with comprehensive observability pipeline using Prometheus, Grafana, and Loki.',
    date: '2025-10-15',
    readTime: '13 min',
    tags: ['FastAPI', 'React', 'Docker', 'Observability'],
    url: 'https://ayobamidevops.hashnode.dev/deploying-a-full-stack-fastapi-react-app-with-docker-prometheus-grafana-loki-and-nginx',
  },
]

export function BlogList() {
  return (
    <div className="grid gap-8">
      {blogPosts.length > 0 ? (
        blogPosts.map((post, index) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <a href={post.url} target="_blank" rel="noopener noreferrer">
              <div className="p-6 bg-white dark:bg-slate-800/50 rounded-lg border-2 border-slate-200 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 transition-all duration-300 group">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-500 transition-colors">
                    {post.title}
                  </h2>
                  <ArrowRight className="hidden sm:block w-5 h-5 text-teal-600 dark:text-teal-500 group-hover:translate-x-1 transition-transform flex-shrink-0 mt-1 sm:mt-0 sm:ml-4" />
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime} read</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-700 dark:text-slate-300 rounded border border-slate-200 dark:border-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          </motion.article>
        ))
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-16"
        >
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Blog posts coming soon! Stay tuned for technical articles and insights.
          </p>
        </motion.div>
      )}
    </div>
  )
}
