import { Metadata } from 'next'

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://mynewprojectname.com'

export interface GenerateMetadataParams {
  title: string
  description: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  author?: string
  section?: string
  tags?: string[]
}

export function generateMetadata({
  title,
  description,
  keywords = [],
  image = '/images/og-default.jpg',
  url = '',
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  section,
  tags = []
}: GenerateMetadataParams): Metadata {
  // Ensure title is within 60 characters
  const truncatedTitle = title.length > 60 ? title.substring(0, 57) + '...' : title
  
  // Ensure description is within 155 characters
  const truncatedDescription = description.length > 155 ? description.substring(0, 152) + '...' : description

  const metadata: Metadata = {
    title: truncatedTitle,
    description: truncatedDescription,
    keywords: keywords,
    openGraph: {
      title: truncatedTitle,
      description: truncatedDescription,
      url: `${baseUrl}${url}`,
      siteName: 'Mynewprojectname',
      images: [
        {
          url: image.startsWith('http') ? image : `${baseUrl}${image}`,
          width: 1200,
          height: 630,
          alt: truncatedTitle,
        },
      ],
      locale: 'en_US',
      type: type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(author && { authors: [{ name: author }] }),
      ...(section && { section }),
      ...(tags.length > 0 && { tags }),
    },
    twitter: {
      card: 'summary_large_image',
      title: truncatedTitle,
      description: truncatedDescription,
      images: [image.startsWith('http') ? image : `${baseUrl}${image}`],
      creator: '@mynewprojectname',
    },
    alternates: {
      canonical: `${baseUrl}${url}`,
      languages: {
        'en': `${baseUrl}${url}`,
        'es': `${baseUrl}/es${url}`,
        'ca': `${baseUrl}/ca${url}`,
      },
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
  }

  return metadata
}

// Helper function for blog post metadata
export function generateBlogPostMetadata(
  post: {
    title: string
    description: string
    slug: string
    publishedAt: string
    updatedAt?: string
    author?: string
    category?: string
    tags?: string[]
    image?: string
  }
): Metadata {
  return generateMetadata({
    title: post.title,
    description: post.description,
    keywords: ['blog', 'engineering', 'tech', post.category, ...(post.tags || [])].filter(
      (value): value is string => Boolean(value)
    ),
    image: post.image || '/images/og-blog.jpg',
    url: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    author: post.author,
    section: post.category,
    tags: post.tags,
  })
}

// Helper function for project metadata
export function generateProjectMetadata(
  project: {
    title: string
    description: string
    slug: string
    image?: string
    category?: string
    tags?: string[]
  }
): Metadata {
  return generateMetadata({
    title: project.title,
    description: project.description,
    keywords: ['project', 'case study', 'engineering', project.category, ...(project.tags || [])].filter(
      (value): value is string => Boolean(value)
    ),
    image: project.image || '/images/og-project.jpg',
    url: `/projects/${project.slug}`,
    type: 'website',
    tags: project.tags,
  })
}
