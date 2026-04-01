import { BlogResponse, BlogDetailResponse, BlogFilters, Article } from '@/types/article';
import articlesData from '@/data/articles.json';

// Mock data for now - replace with actual API calls
const mockArticles: Article[] = articlesData as Article[];

export async function getBlogs(filters?: BlogFilters, page: number = 1, limit: number = 10): Promise<BlogResponse> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles?${new URLSearchParams({
    //   page: page.toString(),
    //   limit: limit.toString(),
    //   ...filters
    // })}`);
    // return await response.json();

    // Mock implementation
    let filteredArticles = [...mockArticles];

    // Apply filters
    if (filters?.category) {
      filteredArticles = filteredArticles.filter(article => article.category === filters.category);
    }

    if (filters?.tags && filters.tags.length > 0) {
      filteredArticles = filteredArticles.filter(article => 
        filters.tags!.some(tag => article.tags.includes(tag))
      );
    }

    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredArticles = filteredArticles.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.excerpt.toLowerCase().includes(searchTerm) ||
        article.content.toLowerCase().includes(searchTerm)
      );
    }

    if (filters?.featured !== undefined) {
      filteredArticles = filteredArticles.filter(article => article.featured === filters.featured);
    }

    if (filters?.author) {
      filteredArticles = filteredArticles.filter(article => article.author === filters.author);
    }

    if (filters?.dateFrom) {
      filteredArticles = filteredArticles.filter(article => 
        new Date(article.publishedAt) >= new Date(filters.dateFrom!)
      );
    }

    if (filters?.dateTo) {
      filteredArticles = filteredArticles.filter(article => 
        new Date(article.publishedAt) <= new Date(filters.dateTo!)
      );
    }

    // Sort by published date (newest first)
    filteredArticles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedArticles = filteredArticles.slice(startIndex, endIndex);

    return {
      articles: paginatedArticles,
      total: filteredArticles.length,
      page,
      limit,
      totalPages: Math.ceil(filteredArticles.length / limit)
    };
  } catch (error) {
    console.error('Error fetching blogs:', error);
    throw new Error('Failed to fetch blogs');
  }
}

export async function getBlogById(id: string): Promise<BlogDetailResponse> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/${id}`);
    // return await response.json();

    // Mock implementation
    const article = mockArticles.find(a => a.id === id);
    if (!article) {
      throw new Error('Article not found');
    }

    // Get related articles
    const relatedArticles = article.relatedBlogs 
      ? mockArticles.filter(a => 
          (article.relatedBlogs && article.relatedBlogs.includes(a.id))
        ).slice(0, 3)
      : [];

    return {
      article: article,
      relatedArticles: relatedArticles
    };
  } catch (error) {
    console.error('Error fetching blog:', error);
    throw new Error('Failed to fetch blog');
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogDetailResponse> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/slug/${slug}`);
    // return await response.json();

    // Mock implementation
    const article = mockArticles.find(a => a.slug === slug);
    if (!article) {
      throw new Error('Article not found');
    }

    // Get related articles
    const relatedArticles = article.relatedBlogs 
      ? mockArticles.filter(a => 
          (article.relatedBlogs && article.relatedBlogs.includes(a.id))
        ).slice(0, 3)
      : [];

    return {
      article: article,
      relatedArticles: relatedArticles
    };
  } catch (error) {
    console.error('Error fetching blog by slug:', error);
    throw new Error('Failed to fetch blog');
  }
}

export async function getFeaturedBlogs(limit: number = 5): Promise<Article[]> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/featured?limit=${limit}`);
    // return await response.json();

    // Mock implementation
    const featuredArticles = mockArticles
      .filter(article => article.featured)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);

    return featuredArticles;
  } catch (error) {
    console.error('Error fetching featured articles:', error);
    throw new Error('Failed to fetch featured articles');
  }
}

export async function getLatestBlogs(limit: number = 10): Promise<Article[]> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/latest?limit=${limit}`);
    // return await response.json();

    // Mock implementation
    const latestArticles = mockArticles
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);

    return latestArticles;
  } catch (error) {
    console.error('Error fetching latest articles:', error);
    throw new Error('Failed to fetch latest articles');
  }
}

export async function searchBlogs(query: string, limit: number = 10): Promise<Article[]> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    // return await response.json();

    // Mock implementation
    const searchTerm = query.toLowerCase();
    const searchResults = mockArticles
      .filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.excerpt.toLowerCase().includes(searchTerm) ||
        article.content.toLowerCase().includes(searchTerm) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      )
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);

    return searchResults;
  } catch (error) {
    console.error('Error searching articles:', error);
    throw new Error('Failed to search articles');
  }
}

export async function getBlogCategories(): Promise<string[]> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch('/api/articles/categories');
    // return await response.json();

    // Mock implementation
    const categories = [...new Set(mockArticles.map(article => article.category))];
    return categories;
  } catch (error) {
    console.error('Error fetching article categories:', error);
    throw new Error('Failed to fetch article categories');
  }
}

export async function getBlogsByCategory(category: string, limit: number = 10): Promise<Article[]> {
  try {
    // TODO: Replace with actual API call
    // const response = await fetch(`/api/articles/category/${category}?limit=${limit}`);
    // return await response.json();

    // Mock implementation
    const categoryArticles = mockArticles
      .filter(article => article.category === category)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);

    return categoryArticles;
  } catch (error) {
    console.error('Error fetching articles by category:', error);
    throw new Error('Failed to fetch articles by category');
  }
}

export async function incrementBlogViews(id: string): Promise<void> {
  try {
    // TODO: Replace with actual API call
    // await fetch(`/api/articles/${id}/views`, { method: 'POST' });

    // Mock implementation - just log for now
    console.log(`Incremented views for blog ${id}`);
  } catch (error) {
    console.error('Error incrementing blog views:', error);
    throw new Error('Failed to increment blog views');
  }
}

// Article API Manager
class BlogApiManager {
  async getBlogs(filters?: BlogFilters, page: number = 1, limit: number = 10): Promise<BlogResponse> {
    return getBlogs(filters, page, limit);
  }

  async getBlogById(id: string): Promise<BlogDetailResponse> {
    return getBlogById(id);
  }

  async getBlogBySlug(slug: string): Promise<BlogDetailResponse> {
    return getBlogBySlug(slug);
  }

  async getFeaturedBlogs(limit: number = 5): Promise<Article[]> {
    return getFeaturedBlogs(limit);
  }

  async getLatestBlogs(limit: number = 10): Promise<Article[]> {
    return getLatestBlogs(limit);
  }

  async searchBlogs(query: string, limit: number = 10): Promise<Article[]> {
    return searchBlogs(query, limit);
  }

  async getBlogCategories(): Promise<string[]> {
    return getBlogCategories();
  }

  async getBlogsByCategory(category: string, limit: number = 10): Promise<Article[]> {
    return getBlogsByCategory(category, limit);
  }

  async incrementBlogViews(id: string): Promise<void> {
    return incrementBlogViews(id);
  }
}

// Export singleton instance
export const blogApi = new BlogApiManager();

