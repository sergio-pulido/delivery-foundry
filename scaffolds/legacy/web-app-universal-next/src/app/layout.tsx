import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import LayoutWrapper from '@/components/layout/LayoutWrapper';
import I18nProvider from '@/components/I18nProvider';

const inter = Inter({ subsets: ['latin'] });

// Static metadata for the application
export const metadata: Metadata = {
  title: {
    default: 'Your Project Name - Template',
    template: '%s | Your Project Name'
  },
  description: 'A modern Next.js template with TypeScript, Tailwind CSS, and internationalization support. Perfect for building scalable web applications.',
  keywords: ['next.js', 'react', 'typescript', 'tailwind', 'template', 'web development'],
  authors: [{ name: 'Your Team' }],
  creator: 'Your Project Name',
  publisher: 'Your Project Name',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://yourproject.com'),
  alternates: {
    canonical: '/',
    languages: {
      'en': '/',
      'es': '/es',
      'ca': '/ca',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Your Project Name',
    title: 'Your Project Name - Modern Web Template',
    description: 'A modern Next.js template with TypeScript, Tailwind CSS, and internationalization support.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Your Project Name - Modern Web Template',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Project Name - Modern Web Template',
    description: 'A modern Next.js template with TypeScript, Tailwind CSS, and internationalization support.',
    images: ['/images/og-image.jpg'],
    creator: '@yourproject',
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
  icons: {
    icon: [
      { url: '/icons/favicon.ico', sizes: 'any' },
      { url: '/icons/favicon.svg', type: 'image/svg+xml' },
      { url: '/icons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { url: '/icons/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/web-app-manifest-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/icons/site.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Your Project Name',
  },
  other: {
    'msapplication-TileColor': '#ffffff',
    'msapplication-config': '/icons/browserconfig.xml',
  },
};

// Separate viewport export for Next.js 15
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <I18nProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </I18nProvider>
      </body>
    </html>
  );
}
