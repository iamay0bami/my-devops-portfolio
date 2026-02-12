import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ayobami-agboola.vercel.app'

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Add individual blog posts here when you have them
    {
      url: `${baseUrl}/blog/kubernetes-monitoring-prometheus-grafana`,
      lastModified: new Date('2026-02-10'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/terraform-azure-best-practices`,
      lastModified: new Date('2026-02-05'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/blog/gitops-argocd-deployment`,
      lastModified: new Date('2026-01-28'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}
