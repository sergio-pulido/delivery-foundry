import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Engineering Insights & Tech Articles',
  description: 'Explore our latest engineering insights, technical articles, and industry best practices. Stay updated with cutting-edge technology and development approaches.',
  keywords: ['blog', 'engineering', 'tech articles', 'insights', 'best practices', 'technology'],
  openGraph: {
    title: 'Blog - Engineering Insights & Tech Articles',
    description: 'Explore our latest engineering insights, technical articles, and industry best practices. Stay updated with cutting-edge technology and development approaches.',
    url: '/blog',
    siteName: 'Mynewprojectname',
    images: [
      {
        url: '/images/og-blog.jpg',
        width: 1200,
        height: 630,
        alt: 'Blog - Engineering Insights & Tech Articles',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog - Engineering Insights & Tech Articles',
    description: 'Explore our latest engineering insights, technical articles, and industry best practices.',
    images: ['/images/og-blog.jpg'],
  },
  alternates: {
    canonical: '/blog',
    languages: {
      'en': '/blog',
      'es': '/es/blog',
      'ca': '/ca/blog',
    },
  },
}
