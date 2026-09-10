import type { BilingualText, Period } from '@/types';
import type { BlogArticle } from './blog';

export interface WorkExperience {
  company: BilingualText;
  position: BilingualText;
  period: Period;
  website?: string;
  articles: BlogArticle[];
}
