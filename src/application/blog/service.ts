/**
 * BlogArticleService
 */

import type { BlogArticle, BlogPlatform } from '@/domain';
import { fetchZennArticles } from '@/infrastructure/api/zenn-client';
import { loadWork } from '@/application/work/loader';

export async function loadAllBlogArticles(): Promise<BlogArticle[]> {
  const zennArticles = await fetchZennArticles();
  const works = await loadWork();
  const zennConverted = zennArticles.map((article) => ({
    title: article.title,
    url: `https://zenn.dev${article.path}`,
    publishedAt: new Date(article.published_at),
    platform: 'zenn' as const,
  }));
  return [...zennConverted, ...works.flatMap((work) => work.articles)].sort(
    (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime(),
  );
}

export async function loadBlogArticlesByPlatform(platform: BlogPlatform): Promise<BlogArticle[]> {
  const allArticles = await loadAllBlogArticles();
  return allArticles.filter((article) => article.platform === platform);
}
