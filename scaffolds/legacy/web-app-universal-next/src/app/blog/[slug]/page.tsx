import { Suspense } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlogBySlug } from '@/api/articles';
import { Article } from '@/types/article';
import ArticleCard from '@/components/cards/ArticleCard';
import { ShareButton, CallToAction } from '@/components/ui';
import { CalendarIcon, ClockIcon, UserIcon, EyeIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { generateBlogPostMetadata } from '@/lib/metadata';

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  try {
    const { article } = await getBlogBySlug(params.slug);
    
    return generateBlogPostMetadata({
      title: article.title,
      description: article.excerpt,
      slug: article.slug,
      publishedAt: article.publishedAt,
      author: article.author,
      category: article.category,
      tags: article.tags,
      image: article.image,
    });
  } catch {
    return {
      title: 'Post Not Found - Mynewprojectname Blog',
      description: 'The requested article post could not be found.',
    };
  }
}

function BlogDetailLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-64 bg-gray-200 animate-pulse"></div>
          <div className="p-8 space-y-6">
            <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4"></div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-4 bg-gray-200 rounded animate-pulse"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function BlogDetail({ params }: BlogDetailPageProps) {
  try {
    const { article, relatedArticles } = await getBlogBySlug(params.slug);
    
    // Increment view count (this would be done in a real app)
    // await incrementBlogViews(article.id);

    const formatDate = (dateString: string) => {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    };

    const formatReadTime = (minutes: number) => {
      if (minutes < 1) return 'Less than 1 min read';
      if (minutes === 1) return '1 min read';
      return `${minutes} min read`;
    };

    const getCategoryColor = (category: string) => {
      switch (category) {
        case 'Research':
          return 'bg-blue-100 text-blue-800';
        case 'Innovation':
          return 'bg-purple-100 text-purple-800';
        case 'Technology':
          return 'bg-indigo-100 text-indigo-800';
        case 'Government':
          return 'bg-red-100 text-red-800';
        case 'Events':
          return 'bg-orange-100 text-orange-800';
        case 'General':
          return 'bg-gray-100 text-gray-800';
        default:
          return 'bg-green-100 text-green-800';
      }
    };



    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
        {/* Back Button and Share Button */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="flex justify-between items-center mb-6">
            <a
              href="/article"
              className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
            >
              <ArrowLeftIcon className="h-4 w-4 mr-2" />
              Back to Blog
            </a>
            <ShareButton
              title={article.title}
              text={article.excerpt}
              url={`http://${process.env.NEXT_PUBLIC_APP_HOST || 'localhost:3000'}/article/${params.slug}`}
              className="inline-flex items-center px-3 py-1.5 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <article className="bg-white rounded-xl shadow-lg overflow-hidden">
            {/* Hero Image */}
            <div className="relative h-64 md:h-96 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              
              {/* Featured Badge */}
              {article.featured && (
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 text-white text-sm font-semibold rounded-full shadow-sm bg-gradient-to-r from-yellow-500 to-orange-500">
                    Featured Post
                  </span>
                </div>
              )}

              {/* Category Badge */}
              <div className="absolute top-6 right-6">
                <span className={`px-4 py-2 text-sm font-semibold rounded-full shadow-sm ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-8">
              {/* Article Header */}
              <header className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {article.title}
                </h1>
                
                {article.subtitle && (
                  <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                    {article.subtitle}
                  </p>
                )}

                {/* Meta Information */}
                <div className="flex flex-wrap items-center gap-6 text-gray-600 text-sm mb-6">
                  <div className="flex items-center">
                    <UserIcon className="h-4 w-4 mr-2" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-2" />
                    <span>{formatDate(article.publishedAt)}</span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-2" />
                    <span>{formatReadTime(article.readTime)}</span>
                  </div>
                  {article.views && (
                    <div className="flex items-center">
                      <EyeIcon className="h-4 w-4 mr-2" />
                      <span>{article.views.toLocaleString()} views</span>
                    </div>
                  )}
                </div>

                {/* Tags */}
                {article.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm font-medium bg-green-100 text-green-800 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Source Information */}
                {article.source && (
                  <div className="text-sm text-gray-500">
                    Source: {article.source}
                  </div>
                )}
              </header>

              {/* Article Body */}
              <div className="prose prose-lg max-w-none">
                {article.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-6 text-gray-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Article Footer */}
              <footer className="mt-12 pt-8 border-t border-gray-200">
                <div className="text-sm text-gray-500">
                  {article.updatedAt && article.updatedAt !== article.publishedAt && (
                    <p>Last updated: {formatDate(article.updatedAt)}</p>
                  )}
                </div>
              </footer>
            </div>
          </article>

          {/* Related Posts */}
          {relatedArticles && relatedArticles.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Posts</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedArticles.map((relatedArticle: Article) => (
                  <ArticleCard key={relatedArticle.id} article={relatedArticle} />
                ))}
              </div>
            </section>
          )}

          {/* Call to Action */}
          <div className="mt-16">
            <CallToAction />
          </div>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}

export default function BlogDetailPage(props: BlogDetailPageProps) {
  return (
    <Suspense fallback={<BlogDetailLoadingSkeleton />}>
      <BlogDetail {...props} />
    </Suspense>
  );
}
