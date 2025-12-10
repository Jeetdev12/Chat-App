import { CategoryInfo } from '@/types';

export const CATEGORIES: CategoryInfo[] = [
  { value: 'all', label: 'All Topics', icon: '🌟' },
  { value: 'general', label: 'General', icon: '💡' },
  { value: 'nutrition', label: 'Nutrition', icon: '🥗' },
  { value: 'weight-loss', label: 'Weight Loss', icon: '⚖️' },
  { value: 'meal-planning', label: 'Meal Planning', icon: '📋' },
  { value: 'supplements', label: 'Supplements', icon: '💊' },
];

export const WELCOME_MESSAGE = "Hello! I'm your diet FAQ assistant. Ask me anything about nutrition, diet, and healthy eating!";

export const NO_RESULTS_MESSAGE = "I couldn't find a specific answer to that question. Try rephrasing or ask about general diet, nutrition, or healthy eating topics.";

export const ERROR_MESSAGE = "Sorry, I encountered an error. Please try again.";

export const SUGGESTED_QUESTIONS = [
  "What is a balanced diet?",
  "How much water should I drink daily?",
  "What are macronutrients?",
  "Is intermittent fasting effective?",
  "How can I meal prep for the week?",
];