/**
 * Development集約
 */

import type { BilingualText, Period, ExternalLink } from '@/types';

export type DevelopmentArea = 'academic' | 'app-development' | 'machine-learning';

export interface Development {
  id: string;
  area: DevelopmentArea;
  period: Period;
  name: BilingualText;
  title: BilingualText;
  image?: BilingualText;
  repository?: string;
  links?: ExternalLink[];
}
