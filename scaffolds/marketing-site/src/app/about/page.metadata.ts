import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Senior Engineering Team & Process',
  description: 'Meet our senior engineering team. We deliver critical platforms with automation by default, security by design, and observability from day one.',
  keywords: ['about us', 'engineering team', 'senior developers', 'process', 'tech stack', 'case studies'],
  openGraph: {
    title: 'About Us - Senior Engineering Team & Process',
    description: 'Meet our senior engineering team. We deliver critical platforms with automation by default, security by design, and observability from day one.',
    url: '/about',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-about.jpg',
        width: 1200,
        height: 630,
        alt: 'About Us - Senior Engineering Team & Process',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Us - Senior Engineering Team & Process',
    description: 'Meet our senior engineering team. We deliver critical platforms with automation by default, security by design, and observability from day one.',
    images: ['/images/og-about.jpg'],
  },
  alternates: {
    canonical: '/about',
    languages: {
      'en': '/about',
      'es': '/es/about',
      'ca': '/ca/about',
    },
  },
}
