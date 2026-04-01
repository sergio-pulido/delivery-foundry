export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Services' | 'Why Choose Us' | 'Process' | 'Technology' | 'Support' | 'Quality' | 'Engagement' | 'Training' | 'Consultation' | 'Implementation';
  tags: string[];
  status: 'published' | 'draft' | 'archived';
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt?: string;
  views?: number;
  helpful?: number;
  notHelpful?: number;
  relatedFaqs?: string[];
}

export interface FAQCategory {
  id: string;
  name: string;
  description: string;
  icon?: string;
  color?: string;
  count: number;
}

export interface FAQFilters {
  category?: string;
  tags?: string[];
  search?: string;
  featured?: boolean;
  status?: string;
}

export interface FAQResponse {
  faqs: FAQ[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  categories: FAQCategory[];
}

export interface FAQDetailResponse {
  faq: FAQ;
  relatedFaqs?: FAQ[];
}
