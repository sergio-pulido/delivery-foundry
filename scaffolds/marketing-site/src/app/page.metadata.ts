import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Engineering with Soul - Critical Platforms & Secure Infrastructure',
  description: 'We build reliable, measurable, and secure systems with a senior, hands-on approach. Automation by default, security by design, observability from day one.',
  keywords: ['engineering', 'platforms', 'APIs', 'cloud infrastructure', 'security', 'automation', 'observability'],
  openGraph: {
    title: 'Engineering with Soul - Critical Platforms & Secure Infrastructure',
    description: 'We build reliable, measurable, and secure systems with a senior, hands-on approach. Automation by default, security by design, observability from day one.',
    url: '/',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-home.jpg',
        width: 1200,
        height: 630,
        alt: 'Engineering with Soul - Critical Platforms & Secure Infrastructure',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering with Soul - Critical Platforms & Secure Infrastructure',
    description: 'We build reliable, measurable, and secure systems with a senior, hands-on approach.',
    images: ['/images/og-home.jpg'],
  },
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      'es': '/es',
      'ca': '/ca',
    },
  },
}
