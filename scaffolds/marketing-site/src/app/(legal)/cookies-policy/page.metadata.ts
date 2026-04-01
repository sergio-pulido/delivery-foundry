import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookies Policy - Cookie Usage & Management',
  description: 'Learn about our use of cookies and how we manage them. Understand what cookies we use and how you can control them.',
  keywords: ['cookies policy', 'cookie usage', 'cookie management', 'privacy', 'tracking'],
  openGraph: {
    title: 'Cookies Policy - Cookie Usage & Management',
    description: 'Learn about our use of cookies and how we manage them. Understand what cookies we use and how you can control them.',
    url: '/cookies-policy',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-cookies.jpg',
        width: 1200,
        height: 630,
        alt: 'Cookies Policy - Cookie Usage & Management',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cookies Policy - Cookie Usage & Management',
    description: 'Learn about our use of cookies and how we manage them. Understand what cookies we use and how you can control them.',
    images: ['/images/og-cookies.jpg'],
  },
  alternates: {
    canonical: '/cookies-policy',
    languages: {
      'en': '/cookies-policy',
      'es': '/es/cookies-policy',
      'ca': '/ca/cookies-policy',
    },
  },
}
