/**
 * Certification ローダー
 */

import type { Certification } from '@/domain';
import { loadProfile } from '@/application/profile/loader';

export async function loadCertifications(): Promise<Certification[]> {
  const profile = await loadProfile();
  return [...profile.certifications].sort((a, b) => b.date.getTime() - a.date.getTime());
}
