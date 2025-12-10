import mongoose, { Schema, Model } from 'mongoose';
import { IFaq } from '..';

const faqSchema = new Schema<IFaq>(
  {
    question: {
      type: String,
      required: [true, 'Question is required'],
      trim: true,
      maxlength: [500, 'Question cannot exceed 500 characters']
    },
    answer: {
      type: String,
      required: [true, 'Answer is required'],
      maxlength: [2000, 'Answer cannot exceed 2000 characters']
    },
    category: {
      type: String,
      enum: ['general', 'nutrition', 'weight-loss', 'meal-planning', 'supplements'],
      default: 'general'
    },
    keywords: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

// Create text index for search functionality
faqSchema.index({ question: 'text', answer: 'text', keywords: 'text' });

const Faq: Model<IFaq> = mongoose.models.Faq || mongoose.model<IFaq>('Faq', faqSchema);

export default Faq;