import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions - Service Agreement',
  description: 'Read our terms and conditions for using our engineering services. Understand the agreement, rights, and responsibilities for both parties.',
  keywords: ['terms and conditions', 'service agreement', 'legal terms', 'conditions', 'agreement'],
  openGraph: {
    title: 'Terms & Conditions - Service Agreement',
    description: 'Read our terms and conditions for using our engineering services. Understand the agreement, rights, and responsibilities for both parties.',
    url: '/terms-and-conditions',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-terms.jpg',
        width: 1200,
        height: 630,
        alt: 'Terms & Conditions - Service Agreement',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms & Conditions - Service Agreement',
    description: 'Read our terms and conditions for using our engineering services. Understand the agreement, rights, and responsibilities for both parties.',
    images: ['/images/og-terms.jpg'],
  },
  alternates: {
    canonical: '/terms-and-conditions',
    languages: {
      'en': '/terms-and-conditions',
      'es': '/es/terms-and-conditions',
      'ca': '/ca/terms-and-conditions',
    },
  },
}
