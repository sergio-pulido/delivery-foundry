import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQs - Frequently Asked Questions',
  description: 'Find answers to common questions about our engineering services, processes, technology stack, and engagement models.',
  keywords: ['FAQs', 'frequently asked questions', 'engineering services', 'process', 'technology', 'support'],
  openGraph: {
    title: 'FAQs - Frequently Asked Questions',
    description: 'Find answers to common questions about our engineering services, processes, technology stack, and engagement models.',
    url: '/faqs',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-faqs.jpg',
        width: 1200,
        height: 630,
        alt: 'FAQs - Frequently Asked Questions',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQs - Frequently Asked Questions',
    description: 'Find answers to common questions about our engineering services, processes, technology stack, and engagement models.',
    images: ['/images/og-faqs.jpg'],
  },
  alternates: {
    canonical: '/faqs',
    languages: {
      'en': '/faqs',
      'es': '/es/faqs',
      'ca': '/ca/faqs',
    },
  },
}
