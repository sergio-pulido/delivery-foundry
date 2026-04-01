import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pricing Plans - Simple, Transparent Pricing',
  description: 'Choose the perfect plan for your needs. Simple, transparent pricing with no hidden fees. Start with a free trial and scale as you grow.',
  keywords: ['pricing', 'plans', 'subscription', 'pricing tiers', 'free trial', 'enterprise pricing', 'cost', 'value'],
  openGraph: {
    title: 'Pricing Plans - Simple, Transparent Pricing',
    description: 'Choose the perfect plan for your needs. Simple, transparent pricing with no hidden fees. Start with a free trial and scale as you grow.',
    url: '/pricing',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-pricing.jpg',
        width: 1200,
        height: 630,
        alt: 'Pricing Plans - Simple, Transparent Pricing',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing Plans - Simple, Transparent Pricing',
    description: 'Choose the perfect plan for your needs. Simple, transparent pricing with no hidden fees. Start with a free trial and scale as you grow.',
    images: ['/images/og-pricing.jpg'],
  },
  alternates: {
    canonical: '/pricing',
    languages: {
      'en': '/pricing',
      'es': '/es/pricing',
      'ca': '/ca/pricing',
    },
  },
}
