import { useState, useEffect } from 'react';
import { FAQ, CategoryType } from '@/types';
import { faqApi } from '@/lib/api';

interface UseFaqsReturn {
  faqs: FAQ[];
  filteredFaqs: FAQ[];
  isLoading: boolean;
  error: string | null;
  selectedCategory: CategoryType;
  setSelectedCategory: (category: CategoryType) => void;
  refreshFaqs: () => Promise<void>;
}

export const useFaqs = (): UseFaqsReturn => {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [filteredFaqs, setFilteredFaqs] = useState<FAQ[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');

  const loadFaqs = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await faqApi.getAll();
      setFaqs(data);
      setFilteredFaqs(data);
    } catch (err) {
      setError('Failed to load FAQs. Please try again later.');
      console.error('Error loading FAQs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredFaqs(faqs);
    } else {
      setFilteredFaqs(faqs.filter((faq) => faq.category === selectedCategory));
    }
  }, [selectedCategory, faqs]);

  return {
    faqs,
    filteredFaqs,
    isLoading,
    error,
    selectedCategory,
    setSelectedCategory,
    refreshFaqs: loadFaqs,
  };
};