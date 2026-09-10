/**
 * JobHistory ローダー
 */

import type { JobHistory, JobEntry } from '@/domain';
import { loadWork } from '@/application/work/loader';

export async function loadJobHistory(): Promise<JobHistory> {
  const works = await loadWork();

  const jobEntries: JobEntry[] = works.map((work) => ({
    company: work.company,
    position: work.position,
    period: work.period,
    website: work.website,
  }));

  return { entries: jobEntries };
}
