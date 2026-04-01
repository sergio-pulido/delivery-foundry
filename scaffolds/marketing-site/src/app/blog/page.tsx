import { Suspense } from 'react';
import { getBlogs, getBlogCategories } from '@/api/articles';
import BlogListClient from './BlogListClient';

interface BlogPageProps {
  searchParams: {
    page?: string;
    search?: string;
    category?: string;
    tags?: string;
    featured?: string;
  };
}

function BlogLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 overflow-hidden">
              <div className="h-48 bg-slate/10 animate-pulse"></div>
              <div className="p-6 space-y-4">
                <div className="h-4 bg-slate/10 rounded animate-pulse"></div>
                <div className="h-6 bg-slate/10 rounded animate-pulse"></div>
                <div className="h-4 bg-slate/10 rounded animate-pulse w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

async function BlogList({ searchParams }: BlogPageProps) {
  const page = parseInt(searchParams.page || '1');
  const search = searchParams.search || '';
  const category = searchParams.category || '';
  const tags = searchParams.tags ? searchParams.tags.split(',') : [];
  const featured = searchParams.featured === 'true';

  const filters = {
    search,
    category: category || undefined,
    tags: tags.length > 0 ? tags : undefined,
    featured: featured || undefined,
  };

  const [blogResponse, categories] = await Promise.all([
    getBlogs(filters, page, 12),
    getBlogCategories(),
  ]);

  return (
    <BlogListClient 
      blogResponse={blogResponse}
      categories={categories}
      search={search}
      category={category}
      tags={tags}
      featured={featured}
      page={page}
    />
  );
}

export default function BlogPage(props: BlogPageProps) {
  return (
    <Suspense fallback={<BlogLoadingSkeleton />}>
      <BlogList {...props} />
    </Suspense>
  );
}
