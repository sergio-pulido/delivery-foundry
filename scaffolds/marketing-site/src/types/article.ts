export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  content: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  image: string;
  tags: string[];
  category: 'Technology' | 'Innovation' | 'Government' | 'Research' | 'Events' | 'General';
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  readTime: number; // in minutes
  views?: number;
  source?: string;
  externalLink?: string;
  relatedBlogs?: string[];
}

export interface BlogFilters {
  category?: string;
  tags?: string[];
  author?: string;
  dateFrom?: string;
  dateTo?: string;
  featured?: boolean;
  search?: string;
}

export interface BlogResponse {
  articles: Article[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BlogDetailResponse {
  article: Article;
  relatedArticles?: Article[];
}
