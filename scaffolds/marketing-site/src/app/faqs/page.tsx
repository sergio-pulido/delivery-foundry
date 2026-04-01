'use client';

import { useState, useEffect } from 'react';
import { FAQ } from '@/types/faq';
import { useTranslation } from 'react-i18next';
import FaqsHero from '@/components/heroes/FaqsHero';
import FaqCard from '@/components/cards/FaqCard';
import { getCategoryConfig, getAllCategories } from '@/lib/categoryUtils';
import faqsData from '@/data/faqs.json' assert { type: 'json' };
import { 
  MagnifyingGlassIcon, 
  QuestionMarkCircleIcon
} from '@heroicons/react/24/outline';

// Type the imported data as FAQ array
const typedFaqsData: FAQ[] = faqsData as FAQ[];

// Get unique categories from the data
const getCategories = () => {
  const categories = [...new Set(typedFaqsData.map(faq => faq.category))];
  return categories.sort();
};

export default function FAQsPage() {
  const { t } = useTranslation();
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadFaqs();
    loadCategories();
  }, [selectedCategory]);

  const loadFaqs = () => {
    try {
      setLoading(true);
      
      // Filter FAQs based on search and category
      let filteredFaqs = typedFaqsData.filter(faq => {
        const matchesSearch = !searchQuery || 
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCategory = !selectedCategory || faq.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
      });

      // Sort by order
      filteredFaqs.sort((a, b) => a.order - b.order);
      
      setFaqs(filteredFaqs);
    } catch (error) {
      console.error('Error loading FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadCategories = () => {
    setCategories(getCategories());
  };

  const handleSearch = () => {
    loadFaqs();
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
  };

  const toggleOpen = (id: string) => {
    setOpenIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-charcoal/5">
      {/* Hero Section */}
      <FaqsHero />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Category Filters */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            {t('faqs.browseByCategory')}
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => handleCategoryChange('')}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                selectedCategory === ''
                  ? 'bg-azure text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg'
              }`}
            >
              {t('faqs.categories.all')}
            </button>
            {categories.map((category) => {
              const config = getCategoryConfig(category);
              // Fallback to default icon if category config is not found
              const IconComponent = config?.icon || QuestionMarkCircleIcon;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                    selectedCategory === category
                      ? 'bg-azure text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md hover:shadow-lg'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQs Section */}
        <div className="max-w-4xl mx-auto">
          {loading ? (
            <div className="space-y-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse bg-white rounded-2xl shadow-lg p-6">
                  <div className="bg-gray-200 h-6 rounded w-3/4 mb-4"></div>
                  <div className="bg-gray-200 h-4 rounded w-1/2"></div>
                </div>
              ))}
            </div>
          ) : faqs.length > 0 ? (
            <div className="space-y-6">
              {faqs.map(faq => (
                <FaqCard
                  key={faq.id}
                  faq={faq}
                  isOpen={openIds.has(faq.id)}
                  onToggle={toggleOpen}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <QuestionMarkCircleIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('faqs.content.noResults')}</h3>
              <p className="text-gray-600">{t('faqs.content.noResultsDescription')}</p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-azure to-slate rounded-3xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">
              {t('faqs.cta.title')}
            </h2>
            <p className="text-xl text-silver mb-8 max-w-2xl mx-auto">
              {t('faqs.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-white text-azure rounded-xl font-semibold hover:bg-gray-50 transition-colors"
              >
                {t('faqs.cta.contactUs')}
              </a>
              <a
                href="/services"
                className="px-8 py-4 border-2 border-white text-white rounded-xl font-semibold hover:bg-white hover:text-azure transition-colors"
              >
                {t('faqs.cta.viewServices')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
