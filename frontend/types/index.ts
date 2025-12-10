export interface FAQ {
  _id: string;
  question: string;
  answer: string;
  category: 'general' | 'nutrition' | 'weight-loss' | 'meal-planning' | 'supplements';
  keywords: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
}

export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  relatedFaqs?: FAQ[];
}

export type CategoryType = FAQ['category'] | 'all';

export interface CategoryInfo {
  value: CategoryType;
  label: string;
  icon: string;
}