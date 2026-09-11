import { getCollection, render } from 'astro:content';

export interface BilingualText {
	ja: string;
	en?: string;
}

export interface Period {
	startDate: Date;
	endDate?: Date;
}

export interface Profile {
	avatar?: string;
	personalInfo: {
		name: BilingualText & { en: string };
		department: BilingualText & { en: string };
	};
	headline: BilingualText & { en: string };
	bio: BilingualText & { en: string };
	contact: { email: { user: string; domain: string } };
	socialLinks: {
		github: string;
		zenn?: string;
		atcoder?: { url: string; rank: string };
	};
	seo: {
		title: BilingualText & { en: string };
		description: BilingualText & { en: string };
		keywords: BilingualText & { en: string };
	};
	certifications: { date: Date; name: BilingualText }[];
	recognitions: {
		date: Date;
		title: BilingualText;
		links?: string[];
	}[];
}

export interface Research {
	id: string;
	organization: string;
	title: BilingualText;
	summary: BilingualText;
	image?: BilingualText;
	status: 'ongoing' | 'completed';
	period: Period;
}

export interface Development {
	id: string;
	organization: string;
	area: 'academic' | 'app-development' | 'machine-learning';
	period: Period;
	name: BilingualText;
	title: BilingualText;
	image?: BilingualText;
	repository?: string;
	links?: string[];
	awards: Award[];
}

export interface Education {
	id: string;
	period: Period;
	institution: BilingualText;
	affiliation: BilingualText;
	laboratory?: { name: BilingualText; website?: string };
}

export interface Award {
	organization: string;
	date: Date;
	title: BilingualText;
	summary?: BilingualText;
	category: Development['area'];
	links?: string[];
}

export interface Talk {
	organization: string;
	date: Date;
	title: BilingualText;
	event: string;
	url: string;
	type: 'presentation' | 'paper-reading';
}

export interface Paper {
	id: string;
	date: Date;
	title: BilingualText;
	authors: BilingualText;
	conference: string;
	researchId: string;
	award?: BilingualText;
	externalUrl?: string;
}

export interface WorkExperience {
	company: BilingualText;
	position: BilingualText;
	summary: BilingualText;
	period: Period;
	website?: string;
	articles: { title: string; url: string; publishedAt: Date; platform: 'note' }[];
}

const byNewest = <T extends { date?: Date; period?: Period }>(items: T[]) =>
	items.sort((a, b) => (b.date ?? b.period!.startDate).getTime() - (a.date ?? a.period!.startDate).getTime());

const workByLatestEnd = (items: WorkExperience[]) =>
	items.sort((a, b) => {
		const aEnd = a.period.endDate?.getTime();
		const bEnd = b.period.endDate?.getTime();

		if (aEnd !== bEnd) {
			if (aEnd === undefined) return -1;
			if (bEnd === undefined) return 1;
			return bEnd - aEnd;
		}

		return b.period.startDate.getTime() - a.period.startDate.getTime();
	});

const imageFor = (data: { image?: string; image_ja?: string; image_en?: string }): BilingualText | undefined => {
	const ja = data.image_ja ?? data.image;
	return ja ? { ja, en: data.image_en ?? ja } : undefined;
};

const organizationFor = (entryId: string) => entryId.split('/')[0] ?? entryId;

const researchFor = (
	data: Awaited<ReturnType<typeof getCollection<'research'>>>[number]['data'],
	organization: string,
): Research => ({
	id: data.id,
	organization,
	title: { ja: data.title_ja, en: data.title_en },
	summary: { ja: data.summary_ja, en: data.summary_en },
	image: imageFor(data),
	status: data.status,
	period: { startDate: data.startDate, endDate: data.endDate },
});

const developmentFor = (
	data: Awaited<ReturnType<typeof getCollection<'developments'>>>[number]['data'],
	organization: string,
): Development => ({
	id: data.id,
	organization,
	area: data.area,
	period: { startDate: data.startDate, endDate: data.endDate },
	name: { ja: data.name_ja, en: data.name_en },
	title: { ja: data.title_ja, en: data.title_en },
	image: imageFor(data),
	repository: data.repository,
	links: data.links,
	awards: data.awards.map((award) => ({
		organization,
		date: award.date,
		title: { ja: award.title_ja, en: award.title_en },
		summary: award.summary_ja ? { ja: award.summary_ja, en: award.summary_en } : undefined,
		category: data.area,
		links: award.links,
	})),
});

export async function loadProfile(): Promise<Profile> {
	const [entry] = await getCollection('profile');
	if (!entry) throw new Error('プロフィールコンテンツが見つかりません。');
	const { data } = entry;
	return {
		avatar: data.avatar,
		personalInfo: data.profile,
		headline: data.profile.headline,
		bio: data.profile.bio,
		contact: data.contact,
		socialLinks: data.socialLinks,
		seo: data.seo,
		certifications: data.certifications,
		recognitions: data.recognitions,
	};
}

export async function loadResearch(): Promise<Research[]> {
	return byNewest((await getCollection('research')).map((entry) => researchFor(entry.data, organizationFor(entry.id))));
}

export async function loadResearchById(id: string) {
	const entry = (await getCollection('research')).find(({ data }) => data.id === id);
	if (!entry) return null;
	return { research: researchFor(entry.data, organizationFor(entry.id)), Content: (await render(entry)).Content };
}

export async function loadDevelopment(): Promise<Development[]> {
	return byNewest((await getCollection('developments')).map((entry) => developmentFor(entry.data, organizationFor(entry.id))));
}

export async function loadDevelopmentById(id: string) {
	const entry = (await getCollection('developments')).find(({ data }) => data.id === id);
	if (!entry) return null;
	return { development: developmentFor(entry.data, organizationFor(entry.id)), Content: (await render(entry)).Content };
}

export async function loadEducation(): Promise<Education[]> {
	return byNewest((await getCollection('education')).map(({ id, data }) => ({
		id: organizationFor(id),
		period: { startDate: data.startDate, endDate: data.endDate },
		institution: { ja: data.institution_ja, en: data.institution_en },
		affiliation: { ja: data.affiliation_ja, en: data.affiliation_en },
		laboratory: data.laboratory && {
			name: { ja: data.laboratory.name_ja, en: data.laboratory.name_en },
			website: data.laboratory.siteUrl,
		},
	})));
}

export async function loadAwardsByCategory(category: Award['category']): Promise<Award[]> {
	return byNewest((await getCollection('awards'))
		.filter(({ data }) => data.category === category)
		.map(({ id, data }) => ({
			organization: organizationFor(id),
			date: data.date,
			title: { ja: data.title_ja, en: data.title_en },
			summary: data.summary_ja ? { ja: data.summary_ja, en: data.summary_en } : undefined,
			category: data.category,
			links: data.links,
		})));
}

export async function loadTalks(): Promise<Talk[]> {
	return byNewest((await getCollection('talks')).map(({ id, data }) => ({
		organization: organizationFor(id),
		date: data.date,
		title: { ja: data.title_ja, en: data.title_en },
		event: data.event,
		url: data.url,
		type: data.type,
	})));
}

export async function loadPapersByResearchId(researchId: string): Promise<Paper[]> {
	return byNewest((await getCollection('papers'))
		.filter(({ data }) => data.researchId === researchId)
		.map((entry) => ({
			id: entry.id,
			date: entry.data.date,
			title: { ja: entry.data.title_ja, en: entry.data.title_en },
			authors: { ja: entry.data.authors_ja, en: entry.data.authors_en },
			conference: entry.data.conference,
			researchId: entry.data.researchId,
			award: entry.data.award_ja ? { ja: entry.data.award_ja, en: entry.data.award_en } : undefined,
			externalUrl: entry.data.externalUrl,
		})));
}

export async function loadWork(): Promise<WorkExperience[]> {
	return workByLatestEnd((await getCollection('work')).map(({ data }) => ({
		company: data.company,
		position: data.position,
		summary: data.summary,
		period: { startDate: data.startDate, endDate: data.endDate },
		website: data.website,
		articles: data.articles.map((article) => ({
			title: article.title,
			url: article.url,
			publishedAt: article.date,
			platform: article.platform,
		})),
	})));
}

export function formatYearMonth(date: Date): string {
	return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}`;
}
