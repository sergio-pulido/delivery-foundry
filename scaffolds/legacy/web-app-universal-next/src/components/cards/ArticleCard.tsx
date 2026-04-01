'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { CalendarIcon, ClockIcon, UserIcon, EyeIcon } from '@heroicons/react/24/outline';
import { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const [imageSrc, setImageSrc] = useState<string>(article.image || '/images/placeholder.png');

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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
    <Link href={`/blog/${article.slug}`} className="block group" aria-label={`Read ${article.title}`}>
      <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer h-full flex flex-col">
        {/* Image Section */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={imageSrc}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImageSrc('/images/placeholder.png')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          
          {/* Featured Badge */}
          {article.featured && (
            <div className="absolute top-3 left-3">
              <span className="px-3 py-1 text-white text-xs font-semibold rounded-full shadow-sm bg-gradient-to-r from-yellow-500 to-orange-500">
                Featured
              </span>
            </div>
          )}

          {/* Category Badge */}
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${getCategoryColor(article.category)}`}>
              {article.category}
            </span>
          </div>

          {/* Views Count */}
          {article.views && (
            <div className="absolute bottom-3 right-3 flex items-center text-white text-sm bg-black/30 px-2 py-1 rounded-full">
              <EyeIcon className="h-4 w-4 mr-1" />
              {article.views.toLocaleString()}
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-6 flex-1 flex flex-col">
          {/* Meta Information */}
          <div className="flex items-center text-gray-600 text-sm mb-3 space-x-4">
            <div className="flex items-center">
              <CalendarIcon className="h-4 w-4 mr-1" />
              <span>{formatDate(article.publishedAt)}</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              <span>{article.readTime} min read</span>
            </div>
          </div>

          {/* Author */}
          <div className="flex items-center text-gray-600 text-sm mb-4">
            <UserIcon className="h-4 w-4 mr-1" />
            <span>{article.author}</span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors line-clamp-2">
            {article.title}
          </h3>

          {/* Subtitle */}
          {article.subtitle && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {article.subtitle}
            </p>
          )}

          {/* Excerpt */}
          <p className="text-gray-700 text-sm mb-4 line-clamp-3 flex-1">
            {article.excerpt}
          </p>

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {article.tags.length > 3 && (
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                  +{article.tags.length - 3} more
                </span>
              )}
            </div>
          )}

          {/* Read More Button */}
          <div className="mt-auto">
            <div className="inline-flex items-center text-green-600 font-semibold text-sm group-hover:text-green-700 transition-colors">
              Read More
              <svg className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
