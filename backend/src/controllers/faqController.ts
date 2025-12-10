import { Request, Response } from 'express';
import Faq from '../models/Faq';
import { ApiResponse, IFaq } from '..';

export const getAllFaqs = async (req: Request, res: Response): Promise<void> => {
  try {
    const faqs = await Faq.find().sort({ createdAt: -1 });
    
    const response: ApiResponse<IFaq[]> = {
      success: true,
      data: faqs,
      count: faqs.length
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
    res.status(500).json(response);
  }
};

export const searchFaqs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { q } = req.query;
    
    if (!q || typeof q !== 'string') {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Query parameter "q" is required'
      };
      res.status(400).json(response);
      return;
    }

    // Text search using MongoDB text index
    const faqs = await Faq.find(
      { $text: { $search: q } },
      { score: { $meta: 'textScore' } }
    ).sort({ score: { $meta: 'textScore' } });

    const response: ApiResponse<IFaq[]> = {
      success: true,
      data: faqs,
      count: faqs.length,
      message: faqs.length === 0 ? 'No results found' : undefined
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
    res.status(500).json(response);
  }
};

export const getFaqById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const faq = await Faq.findById(id);
    
    if (!faq) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'FAQ not found'
      };
      res.status(404).json(response);
      return;
    }
    
    const response: ApiResponse<IFaq> = {
      success: true,
      data: faq
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
    res.status(500).json(response);
  }
};

export const getFaqsByCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category } = req.params;
    
    const validCategories = ['general', 'nutrition', 'weight-loss', 'meal-planning', 'supplements'];
    if (!validCategories.includes(category)) {
      const response: ApiResponse<null> = {
        success: false,
        error: `Invalid category. Must be one of: ${validCategories.join(', ')}`
      };
      res.status(400).json(response);
      return;
    }
    
    const faqs = await Faq.find({ category }).sort({ createdAt: -1 });
    
    const response: ApiResponse<IFaq[]> = {
      success: true,
      data: faqs,
      count: faqs.length
    };
    
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error occurred'
    };
    res.status(500).json(response);
  }
};