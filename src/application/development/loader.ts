/**
 * Development ローダー
 */

import { getCollection, render } from 'astro:content';
import type { Development } from '@/domain';

function resolveImage(data: { image?: string; image_ja?: string; image_en?: string }) {
  const imageJa = data.image_ja || data.image;
  if (!imageJa) return undefined;
  return { ja: imageJa, en: data.image_en || imageJa };
}

export async function loadDevelopment(): Promise<Development[]> {
  const entries = await getCollection('developments');

  const developments = entries.map((entry) => {
    const data = entry.data;

    const development: Development = {
      id: data.id,
      area: data.area,
      period: {
        startDate: data.startDate,
        endDate: data.endDate,
      },
      name: { ja: data.name_ja, en: data.name_en },
      title: { ja: data.title_ja, en: data.title_en },
      image: resolveImage(data),
      repository: data.repository,
      links: data.links,
    };

    return development;
  });

  return developments.sort(
    (a, b) => b.period.startDate.getTime() - a.period.startDate.getTime()
  );
}

export async function loadDevelopmentWithContent() {
  const entries = await getCollection('developments');

  const developments = await Promise.all(
    entries.map(async (entry) => {
      const { Content } = await render(entry);
      const data = entry.data;

      const development: Development = {
        id: data.id,
        area: data.area,
        period: {
          startDate: data.startDate,
          endDate: data.endDate,
        },
        name: { ja: data.name_ja, en: data.name_en },
        title: { ja: data.title_ja, en: data.title_en },
        image: resolveImage(data),
        repository: data.repository,
        links: data.links,
      };

      return { development, Content };
    })
  );

  return developments.sort(
    (a, b) => b.development.period.startDate.getTime() - a.development.period.startDate.getTime()
  );
}

export async function loadDevelopmentById(id: string) {
  const entries = await getCollection('developments');
  const entry = entries.find((e) => e.data.id === id);

  if (!entry) return null;

  const { Content } = await render(entry);
  const data = entry.data;

  const development: Development = {
    id: data.id,
    area: data.area,
    period: {
      startDate: data.startDate,
      endDate: data.endDate,
    },
    name: { ja: data.name_ja, en: data.name_en },
    title: { ja: data.title_ja, en: data.title_en },
    image: resolveImage(data),
    repository: data.repository,
    links: data.links,
  };

  return { development, Content };
}
