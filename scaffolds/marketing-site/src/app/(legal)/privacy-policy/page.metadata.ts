import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Data Protection & Privacy',
  description: 'Learn how we protect your data and privacy. Our comprehensive privacy policy explains how we collect, use, and safeguard your information.',
  keywords: ['privacy policy', 'data protection', 'privacy', 'data security', 'GDPR'],
  openGraph: {
    title: 'Privacy Policy - Data Protection & Privacy',
    description: 'Learn how we protect your data and privacy. Our comprehensive privacy policy explains how we collect, use, and safeguard your information.',
    url: '/privacy-policy',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-privacy.jpg',
        width: 1200,
        height: 630,
        alt: 'Privacy Policy - Data Protection & Privacy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy - Data Protection & Privacy',
    description: 'Learn how we protect your data and privacy. Our comprehensive privacy policy explains how we collect, use, and safeguard your information.',
    images: ['/images/og-privacy.jpg'],
  },
  alternates: {
    canonical: '/privacy-policy',
    languages: {
      'en': '/privacy-policy',
      'es': '/es/privacy-policy',
      'ca': '/ca/privacy-policy',
    },
  },
}
