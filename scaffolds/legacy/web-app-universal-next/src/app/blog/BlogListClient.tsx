'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import BlogCard from '@/components/cards/ArticleCard';
import BlogSearchAndFilter from '@/components/searchAndFilters/BlogSearchAndFilter';
import BlogHero from '@/components/heroes/BlogHero';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  XMarkIcon,
  DocumentTextIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

interface BlogListClientProps {
  blogResponse: import('@/types/article').BlogResponse;
  categories: string[];
  search: string;
  category: string;
  tags: string[];
  featured: boolean;
  page: number;
}

export default function BlogListClient({ 
  blogResponse, 
  categories, 
  search, 
  category, 
  tags, 
  featured, 
  page 
}: BlogListClientProps) {
  const { t } = useTranslation();
  const [showSearchFilter, setShowSearchFilter] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <BlogHero />
      
      <div id="blog-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Results Summary */}
        <div className="mb-12">
          <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-3xl font-bold text-charcoal mb-2">
                  {search || category || featured ? t('blog.results.title', 'Search Results') : t('blog.latest.title', 'Latest Posts')}
                </h2>
                <p className="text-lg text-slate">
                  {blogResponse.total} {blogResponse.total === 1 ? t('blog.results.article', 'article') : t('blog.results.articles', 'articles')} {t('blog.results.found', 'found')}
                  {search && ` ${t('blog.results.for', 'for')} "${search}"`}
                  {category && ` ${t('blog.results.in', 'in')} ${category}`}
                  {featured && ` (${t('blog.results.featured', 'featured only')})`}
                </p>
              </div>
              <div className="flex items-center space-x-4 mt-6 sm:mt-0">
                {blogResponse.totalPages > 1 && (
                  <div className="bg-slate/10 rounded-lg px-4 py-2">
                    <p className="text-sm text-slate font-medium">
                      {t('blog.pagination.page', 'Page')} {page} {t('blog.pagination.of', 'of')} {blogResponse.totalPages}
                    </p>
                  </div>
                )}
                <button
                  onClick={() => setShowSearchFilter(!showSearchFilter)}
                  className="inline-flex items-center px-6 py-3 bg-gradient-azure text-white text-sm font-semibold rounded-xl hover:shadow-azure-hover hover:-translate-y-1 transition-all duration-300"
                >
                  {showSearchFilter ? (
                    <>
                      <XMarkIcon className="w-4 h-4 mr-2" />
                      {t('blog.filters.hide', 'Hide Filters')}
                    </>
                  ) : (
                    <>
                      <FunnelIcon className="w-4 h-4 mr-2" />
                      {t('blog.filters.show', 'Show Filters')}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section - Conditionally Rendered */}
        {showSearchFilter && (
          <div className="mb-12">
            <BlogSearchAndFilter
              categories={categories}
              currentCategory={category}
              currentSearch={search}
              currentTags={tags}
              currentFeatured={featured}
            />
          </div>
        )}

        {/* Blog Posts Grid */}
        {blogResponse.articles && blogResponse.articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {blogResponse.articles.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 mx-auto mb-8 bg-gradient-azure/10 rounded-full flex items-center justify-center">
                <MagnifyingGlassIcon className="w-12 h-12 text-azure" />
              </div>
              <h3 className="text-2xl font-bold text-charcoal mb-4">{t('blog.noResults.title', 'No posts found')}</h3>
              <p className="text-lg text-slate mb-8 leading-relaxed">
                {search 
                  ? t('blog.noResults.search', 'No posts match your search for "{search}". Try different keywords or browse all posts.', { search })
                  : t('blog.noResults.general', 'No posts are currently available. Please check back soon.')
                }
              </p>
              {search && (
                <a
                  href="/blog"
                  className="inline-flex items-center px-8 py-4 bg-gradient-azure text-white font-semibold rounded-xl hover:shadow-azure-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <DocumentTextIcon className="w-5 h-5 mr-2" />
                  {t('blog.noResults.viewAll', 'View All Posts')}
                </a>
              )}
            </div>
          </div>
        )}

        {/* Pagination */}
        {blogResponse.totalPages > 1 && (
          <div className="flex justify-center">
            <nav className="flex items-center space-x-2 bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-4">
              {page > 1 && (
                <a
                  href={`/blog?page=${page - 1}${search ? `&search=${search}` : ''}${category ? `&category=${category}` : ''}${tags.length > 0 ? `&tags=${tags.join(',')}` : ''}${featured ? '&featured=true' : ''}`}
                  className="inline-flex items-center px-4 py-2 text-sm font-semibold text-slate bg-white border border-slate/30 rounded-lg hover:bg-slate/5 transition-colors"
                >
                  <ArrowLeftIcon className="w-4 h-4 mr-2" />
                  {t('blog.pagination.previous', 'Previous')}
                </a>
              )}
              
              {Array.from({ length: Math.min(5, blogResponse.totalPages) }, (_, i) => {
                const pageNum = Math.max(1, Math.min(blogResponse.totalPages - 4, page - 2)) + i;
                return (
                  <a
                    key={pageNum}
                    href={`/blog?page=${pageNum}${search ? `&search=${search}` : ''}${category ? `&category=${category}` : ''}${tags.length > 0 ? `&tags=${tags.join(',')}` : ''}${featured ? '&featured=true' : ''}`}
                    className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 ${
                      pageNum === page
                        ? 'text-white bg-gradient-azure shadow-azure-hover'
                        : 'text-slate bg-white border border-slate/30 hover:bg-slate/5'
                    }`}
                  >
                    {pageNum}
                  </a>
                );
              })}
              
              {page < blogResponse.totalPages && (
                <a
                  href={`/blog?page=${page + 1}${search ? `&search=${search}` : ''}${category ? `&category=${category}` : ''}${tags.length > 0 ? `&tags=${tags.join(',')}` : ''}${featured ? '&featured=true' : ''}`}
                  className="inline-flex items-center px-4 py-2 text-sm font-semibold text-slate bg-white border border-slate/30 rounded-lg hover:bg-slate/5 transition-colors"
                >
                  {t('blog.pagination.next', 'Next')}
                  <ArrowRightIcon className="w-4 h-4 ml-2" />
                </a>
              )}
            </nav>
          </div>
        )}
      </div>
    </div>
  );
}
