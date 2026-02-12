import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Navigation } from '@/components/Navigation'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Ayobami Agboola | DevOps Engineer',
  description: 'DevOps Engineer with 3 years of experience architecting cloud-native environments. Specialized in Kubernetes, Terraform, GitOps, and observability.',
  keywords: ['DevOps', 'Kubernetes', 'Terraform', 'GitOps', 'Cloud Engineering', 'Azure', 'CI/CD', 'ArgoCD', 'Prometheus', 'Grafana'],
  authors: [{ name: 'Ayobami Agboola' }],
  creator: 'Ayobami Agboola',
  metadataBase: new URL('https://ayobami-agboola.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ayobami-agboola.vercel.app',
    title: 'Ayobami Agboola | DevOps Engineer',
    description: 'DevOps Engineer specializing in Kubernetes orchestration, Infrastructure as Code, and cloud-native architectures.',
    siteName: 'Ayobami Agboola Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ayobami Agboola - DevOps Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ayobami Agboola | DevOps Engineer',
    description: 'DevOps Engineer specializing in Kubernetes, Terraform, and GitOps workflows.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
