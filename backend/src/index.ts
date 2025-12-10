import { Document } from 'mongoose';

export interface IFaq extends Document {
  question: string;
  answer: string;
  category: 'general' | 'nutrition' | 'weight-loss' | 'meal-planning' | 'supplements';
  keywords: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  count?: number;
}

export interface SearchQuery {
  q: string;
}

export interface FaqSeedData {
  question: string;
  answer: string;
  category: IFaq['category'];
  keywords: string[];
}