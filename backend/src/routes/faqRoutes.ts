import express, { Router } from 'express';
import { getAllFaqs, getFaqById, getFaqsByCategory, searchFaqs } from '../controllers/faqController';

const router: Router = express.Router();

// Get all FAQs
router.get('/',getAllFaqs);

// Search FAQs
router.get('/search',searchFaqs);

// Get FAQs by category
router.get('/category/:category', getFaqsByCategory);

// Get FAQ by ID (must be last to avoid conflicts)
router.get('/:id',getFaqById);

export default router;