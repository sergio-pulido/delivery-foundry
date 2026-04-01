import { MetadataRoute } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://mynewprojectname.com'

// Define all routes for the sitemap
const routes = [
  { path: '', priority: 1.0, changefreq: 'daily' },
  { path: '/about', priority: 0.8, changefreq: 'weekly' },
  { path: '/blog', priority: 0.8, changefreq: 'weekly' },
  { path: '/contact', priority: 0.7, changefreq: 'monthly' },
  { path: '/faqs', priority: 0.6, changefreq: 'monthly' },
  { path: '/privacy-policy', priority: 0.3, changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: 0.3, changefreq: 'yearly' },
  { path: '/cookies-policy', priority: 0.3, changefreq: 'yearly' },
]

// Supported locales
const locales = ['en', 'es', 'ca']

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = []

  // Generate entries for each route and locale
  routes.forEach(({ path, priority, changefreq }) => {
    locales.forEach((locale) => {
      const url = locale === 'en' 
        ? `${baseUrl}${path}` 
        : `${baseUrl}/${locale}${path}`
      
      sitemapEntries.push({
        url,
        lastModified: new Date(),
        changeFrequency: changefreq as any,
        priority,
        alternates: {
          languages: {
            'en': locale === 'en' ? url : `${baseUrl}${path}`,
            'es': locale === 'es' ? url : `${baseUrl}/es${path}`,
            'ca': locale === 'ca' ? url : `${baseUrl}/ca${path}`,
          }
        }
      })
    })
  })

  return sitemapEntries
}
