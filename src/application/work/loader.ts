import { getCollection } from 'astro:content';
import type { WorkExperience } from '@/domain';

export async function loadWork(): Promise<WorkExperience[]> {
  const entries = await getCollection('work');

  if (entries.length === 0) {
    throw new Error('work コンテンツが見つかりません。');
  }

  return entries
    .map(({ data }) => ({
      company: data.company,
      position: data.position,
      period: {
        startDate: data.startDate,
        endDate: data.endDate,
      },
      website: data.website,
      articles: data.articles.map((article) => ({
        title: article.title,
        url: article.url,
        publishedAt: article.date,
        platform: article.platform,
      })),
    }))
    .sort((a, b) => b.period.startDate.getTime() - a.period.startDate.getTime());
}
