'use client';

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { FAQ } from '@/types/faq';
import { getCategoryConfig, getDefaultConfig } from '@/lib/categoryUtils';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

interface FaqCardProps {
  faq: FAQ;
  isOpen: boolean;
  onToggle: (id: string) => void;
}

export default function FaqCard({ faq, isOpen, onToggle }: FaqCardProps) {
  const config = getCategoryConfig(faq.category) || getDefaultConfig();
  const IconComponent = config.icon;

  const handleToggle = () => {
    onToggle(faq.id);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <button
        onClick={handleToggle}
        className="w-full flex items-start justify-between gap-6 p-6 hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-azure"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${faq.id}`}
      >
        <div className="flex-1 text-left">
          <div className="flex items-start gap-4">
            <div className={`flex-shrink-0 w-10 h-10 ${config.bgColor} rounded-xl flex items-center justify-center`}>
              <IconComponent className={`w-5 h-5 ${config.color.replace('text-', 'text-').replace('bg-', '')}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {faq.question}
              </h3>
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
                  {faq.category}
                </span>
                {faq.featured && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    Featured
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
        <ChevronDownIcon 
          className={`w-6 h-6 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
          aria-hidden="true"
        />
      </button>
      
      {isOpen && (
        <div 
          id={`faq-answer-${faq.id}`}
          className="px-6 pb-6 border-t border-slate-100"
          aria-labelledby={`faq-question-${faq.id}`}
        >
          <div className="pt-6">
            <div className="prose prose-slate max-w-none">
              <ReactMarkdown 
                components={{
                  // Customize markdown components for better styling
                  p: ({ children }) => <p className="mb-4 last:mb-0 text-gray-700 leading-relaxed">{children}</p>,
                  ul: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-1">{children}</ul>,
                  ol: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-1">{children}</ol>,
                  li: ({ children }) => <li className="text-gray-700">{children}</li>,
                  strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
                  em: ({ children }) => <em className="italic text-gray-800">{children}</em>,
                  h1: ({ children }) => <h1 className="text-2xl font-bold text-gray-900 mb-4">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-xl font-bold text-gray-900 mb-3">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-lg font-semibold text-gray-900 mb-2">{children}</h3>,
                  h4: ({ children }) => <h4 className="text-base font-semibold text-gray-900 mb-2">{children}</h4>,
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-azure pl-4 italic text-gray-600 mb-4">
                      {children}
                    </blockquote>
                  ),
                  code: ({ children }) => (
                    <code className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm font-mono">
                      {children}
                    </code>
                  ),
                  pre: ({ children }) => (
                    <pre className="bg-gray-100 text-gray-800 p-4 rounded-lg overflow-x-auto mb-4">
                      {children}
                    </pre>
                  ),
                }}
              >
                {faq.answer}
              </ReactMarkdown>
            </div>
            
            {/* FAQ Stats */}
            <div className="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-4">
                {faq.views && (
                  <span>👁️ {faq.views.toLocaleString()} views</span>
                )}
                {faq.helpful && (
                  <span>👍 {faq.helpful} helpful</span>
                )}
                {faq.notHelpful && faq.notHelpful > 0 && (
                  <span>👎 {faq.notHelpful} not helpful</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span>Was this helpful?</span>
                <button className="text-azure hover:text-azure/80 font-medium">Yes</button>
                <span>•</span>
                <button className="text-gray-600 hover:text-gray-700 font-medium">No</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
