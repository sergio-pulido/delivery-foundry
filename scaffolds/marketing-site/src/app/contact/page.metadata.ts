import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Get in Touch for Your Project',
  description: 'Ready to start your project? Contact our senior engineering team for critical platforms, solid APIs, and secure cloud infrastructure solutions.',
  keywords: ['contact', 'get in touch', 'project consultation', 'engineering services', 'consultation'],
  openGraph: {
    title: 'Contact Us - Get in Touch for Your Project',
    description: 'Ready to start your project? Contact our senior engineering team for critical platforms, solid APIs, and secure cloud infrastructure solutions.',
    url: '/contact',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-contact.jpg',
        width: 1200,
        height: 630,
        alt: 'Contact Us - Get in Touch for Your Project',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Us - Get in Touch for Your Project',
    description: 'Ready to start your project? Contact our senior engineering team for critical platforms, solid APIs, and secure cloud infrastructure solutions.',
    images: ['/images/og-contact.jpg'],
  },
  alternates: {
    canonical: '/contact',
    languages: {
      'en': '/contact',
      'es': '/es/contact',
      'ca': '/ca/contact',
    },
  },
}
