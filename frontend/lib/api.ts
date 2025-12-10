import { FAQ, ApiResponse } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class FaqApiService {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async getAll(): Promise<FAQ[]> {
    try {
      const response = await fetch(`${this.baseUrl}/api/faqs`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ApiResponse<FAQ[]> = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching FAQs:', error);
      throw error;
    }
  }

  async search(query: string): Promise<FAQ[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/api/faqs/search?q=${encodeURIComponent(query)}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ApiResponse<FAQ[]> = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error searching FAQs:', error);
      throw error;
    }
  }

  async getById(id: string): Promise<FAQ | null> {
    try {
      const response = await fetch(`${this.baseUrl}/api/faqs/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ApiResponse<FAQ> = await response.json();
      return data.data || null;
    } catch (error) {
      console.error('Error fetching FAQ by ID:', error);
      throw error;
    }
  }

  async getByCategory(category: string): Promise<FAQ[]> {
    try {
      const response = await fetch(
        `${this.baseUrl}/api/faqs/category/${category}`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: ApiResponse<FAQ[]> = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching FAQs by category:', error);
      throw error;
    }
  }

  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/health`);
      return response.ok;
    } catch (error) {
      console.error('Health check failed:', error);
      return false;
    }
  }
}

export const faqApi = new FaqApiService(API_URL);