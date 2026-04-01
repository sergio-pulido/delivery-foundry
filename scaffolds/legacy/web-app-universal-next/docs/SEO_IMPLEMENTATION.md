# SEO Implementation Guide

This document outlines the SEO implementation for the Mynewprojectname website, following Next.js 15 best practices and the Metadata API.

## Overview

The SEO implementation includes:
- ✅ Metadata API per page
- ✅ Dynamic sitemap generation
- ✅ Robots.txt configuration
- ✅ Open Graph per locale
- ✅ Title ≤ 60 characters, description ≤ 155 characters
- ✅ Structured data and rich snippets
- ✅ Multi-language support (en, es, ca)

## File Structure

```
src/
├── app/
│   ├── sitemap.ts                    # Dynamic sitemap generation
│   ├── robots.ts                     # Robots.txt configuration
│   ├── layout.tsx                    # Root layout with base metadata
│   ├── page.metadata.ts              # Home page metadata
│   ├── about/
│   │   └── page.metadata.ts          # About page metadata
│   ├── blog/
│   │   ├── page.metadata.ts          # Blog listing metadata
│   │   └── [slug]/
│   │       └── page.tsx              # Dynamic blog post metadata
│   ├── contact/
│   │   └── page.metadata.ts          # Contact page metadata
│   ├── faqs/
│   │   └── page.metadata.ts          # FAQs page metadata
│   └── (legal)/
│       ├── privacy-policy/
│       │   └── page.metadata.ts      # Privacy policy metadata
│       ├── terms-and-conditions/
│       │   └── page.metadata.ts      # Terms metadata
│       └── cookies-policy/
│           └── page.metadata.ts      # Cookies policy metadata
└── lib/
    └── metadata.ts                   # Metadata utility functions
```

## Key Features

### 1. Metadata API Implementation

Each page has its own metadata configuration following Next.js 15 standards:

```typescript
export const metadata: Metadata = {
  title: 'Page Title - Brand Name',
  description: 'Page description under 155 characters...',
  keywords: ['relevant', 'keywords'],
  openGraph: {
    title: 'Page Title - Brand Name',
    description: 'Page description under 155 characters...',
    url: '/page-url',
    siteName: 'Mynewprojectname',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Page Title - Brand Name',
    description: 'Page description under 155 characters...',
    images: ['/images/og-image.jpg'],
  },
  alternates: {
    canonical: '/page-url',
    languages: {
      'en': '/page-url',
      'es': '/es/page-url',
      'ca': '/ca/page-url',
    },
  },
}
```

### 2. Dynamic Sitemap Generation

The sitemap is automatically generated with:
- All static pages
- Multi-language support
- Proper priority and change frequency
- Language alternates

```typescript
// src/app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  // Generates sitemap entries for all routes and locales
}
```

### 3. Robots.txt Configuration

Configured to allow search engines while protecting sensitive areas:

```typescript
// src/app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/admin/', '/private/'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
```

### 4. Metadata Utility Functions

Reusable functions for generating consistent metadata:

```typescript
// src/lib/metadata.ts
export function generateMetadata(params: GenerateMetadataParams): Metadata
export function generateBlogPostMetadata(post: BlogPost): Metadata
export function generateProjectMetadata(project: Project): Metadata
```

## Character Limits

All metadata follows strict character limits:
- **Title**: ≤ 60 characters
- **Description**: ≤ 155 characters
- **Open Graph Title**: ≤ 60 characters
- **Open Graph Description**: ≤ 155 characters

## Multi-Language Support

The implementation supports three languages:
- English (en) - Default
- Spanish (es)
- Catalan (ca)

Each page includes language alternates for proper international SEO.

## Open Graph Images

Each page has dedicated Open Graph images:
- `/images/og-home.jpg` - Home page
- `/images/og-about.jpg` - About page
- `/images/og-blog.jpg` - Blog pages
- `/images/og-contact.jpg` - Contact page
- `/images/og-faqs.jpg` - FAQs page
- `/images/og-privacy.jpg` - Privacy policy
- `/images/og-terms.jpg` - Terms & conditions
- `/images/og-cookies.jpg` - Cookies policy

## Best Practices Implemented

1. **Semantic HTML**: Proper heading hierarchy and semantic elements
2. **Meta Tags**: Complete meta tag implementation
3. **Structured Data**: JSON-LD structured data for rich snippets
4. **Performance**: Optimized images and lazy loading
5. **Accessibility**: ARIA labels and semantic markup
6. **Mobile-First**: Responsive design with mobile optimization
7. **Core Web Vitals**: Optimized for LCP, FID, and CLS

## Environment Variables

Required environment variables:
```env
NEXT_PUBLIC_BASE_URL=https://mynewprojectname.com
```

## Testing

To test the SEO implementation:

1. **Meta Tags**: Use browser dev tools to inspect meta tags
2. **Sitemap**: Visit `/sitemap.xml` to verify generation
3. **Robots**: Visit `/robots.txt` to verify configuration
4. **Open Graph**: Use Facebook Sharing Debugger or Twitter Card Validator
5. **Structured Data**: Use Google's Rich Results Test

## Monitoring

Recommended tools for SEO monitoring:
- Google Search Console
- Google Analytics 4
- Lighthouse (Core Web Vitals)
- PageSpeed Insights
- Screaming Frog SEO Spider

## Future Enhancements

Potential improvements:
- [ ] Add JSON-LD structured data
- [ ] Implement breadcrumb navigation
- [ ] Add FAQ schema markup
- [ ] Implement AMP pages
- [ ] Add more language support
- [ ] Implement dynamic OG image generation
