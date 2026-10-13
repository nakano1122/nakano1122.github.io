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
	period: Period;
}

export interface Development {
	id: string;
	organization: string;
	area: 'academic' | 'app-development';
	period: Period;
	name: BilingualText;
	title: BilingualText;
	summary?: BilingualText;
	image?: BilingualText;
	repository?: string;
	links?: string[];
	awards: BilingualText[];
}

export interface Education {
	id: string;
	period: Period;
	institution: BilingualText;
	affiliation: BilingualText;
	laboratory?: { name: BilingualText };
}

export interface Award {
	organization: string;
	date: Date;
	title: BilingualText;
	links?: string[];
}

export interface Talk {
	organization: string;
	date: Date;
	title: BilingualText;
	event: string;
	url: string;
}

export type HobbyCategory = 'machine-learning-study' | 'technical-writing';

export type HobbyCategoryId = HobbyCategory | 'app-development';

export interface HobbyCategoryMetadata {
	category: HobbyCategoryId;
	date: Date;
	title: BilingualText;
	description: BilingualText;
}

export interface Hobby {
	id: string;
	category: HobbyCategory;
	date: Date;
	yearMonth: string;
	categoryTitle: BilingualText;
	categoryDescription: BilingualText;
	title: BilingualText;
	url?: string;
	Content: any;
}

export interface Paper {
	date: Date;
	title: BilingualText;
	authors: BilingualText;
	conference: string;
	award?: BilingualText;
	externalUrl?: string;
}

export interface WorkExperience {
	id: string;
	company: BilingualText;
	position: BilingualText;
	employmentType?: BilingualText;
	summary: BilingualText;
	period: Period;
	website?: string;
	projects: WorkProject[];
}

export interface WorkProject {
	name: BilingualText;
	period: Period;
	position?: BilingualText;
	role?: BilingualText;
	teamSize?: BilingualText;
	summary: BilingualText;
	responsibilities: BilingualText[];
	technologies: string[];
	articles: { title: string; url: string }[];
}

const byNewestDate = <T extends { date: Date }>(items: T[]) =>
	items.sort((a, b) => b.date.getTime() - a.date.getTime());

const byNewestStart = <T extends { period: Period }>(items: T[]) =>
	items.sort((a, b) => b.period.startDate.getTime() - a.period.startDate.getTime());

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

const imageFor = (data: { image_ja?: string; image_en?: string }): BilingualText | undefined => {
	const ja = data.image_ja;
	return ja ? { ja, en: data.image_en ?? ja } : undefined;
};

const organizationFor = (entryId: string) => entryId.split('/')[0] ?? entryId;

const developmentOrganizationFor = (entryId: string) => {
	const [root, organization] = entryId.split('/');
	return root === 'academic' ? organization ?? entryId : root ?? entryId;
};

const researchFor = (
	data: Awaited<ReturnType<typeof getCollection<'research'>>>[number]['data'],
	organization: string,
): Research => ({
	id: data.id,
	organization,
	title: { ja: data.title_ja, en: data.title_en },
	summary: { ja: data.summary_ja, en: data.summary_en },
	image: imageFor(data),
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
	summary: data.summary_ja ? { ja: data.summary_ja, en: data.summary_en } : undefined,
	image: imageFor(data),
	repository: data.repository,
	links: data.links,
	awards: data.awards.map((award) => ({ ja: award.title_ja, en: award.title_en })),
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
	return byNewestStart((await getCollection('research')).map((entry) => researchFor(entry.data, organizationFor(entry.id))));
}

export async function loadResearchById(id: string) {
	const entry = (await getCollection('research')).find(({ data }) => data.id === id);
	if (!entry) throw new Error(`研究コンテンツが見つかりません: ${id}`);
	return { research: researchFor(entry.data, organizationFor(entry.id)), Content: (await render(entry)).Content };
}

export async function loadDevelopment(): Promise<Development[]> {
	return byNewestStart((await getCollection('developments')).map((entry) => developmentFor(entry.data, developmentOrganizationFor(entry.id))));
}

export async function loadDevelopmentById(id: string) {
	const entry = (await getCollection('developments')).find(({ data }) => data.id === id);
	if (!entry) throw new Error(`開発コンテンツが見つかりません: ${id}`);
	return { development: developmentFor(entry.data, organizationFor(entry.id)), Content: (await render(entry)).Content };
}

export async function loadEducation(): Promise<Education[]> {
	return byNewestStart((await getCollection('education')).map(({ id, data }) => ({
		id: organizationFor(id),
		period: { startDate: data.startDate, endDate: data.endDate },
		institution: { ja: data.institution_ja, en: data.institution_en },
		affiliation: { ja: data.affiliation_ja, en: data.affiliation_en },
		laboratory: data.laboratory && {
			name: { ja: data.laboratory.name_ja, en: data.laboratory.name_en },
		},
	})));
}

export async function loadAwards(): Promise<Award[]> {
	return byNewestDate((await getCollection('awards'))
		.map(({ id, data }) => ({
			organization: organizationFor(id),
			date: data.date,
			title: { ja: data.title_ja, en: data.title_en },
			links: data.links,
		})));
}

export async function loadTalks(): Promise<Talk[]> {
	return byNewestDate((await getCollection('talks')).map(({ id, data }) => ({
		organization: organizationFor(id),
		date: data.date,
		title: { ja: data.title_ja, en: data.title_en },
		event: data.event,
		url: data.url,
	})));
}

export async function loadHobbies(): Promise<Hobby[]> {
	const entries = await getCollection('hobbies');
	const hobbies = await Promise.all(entries.map(async (entry) => {
		const { id, data } = entry;
		const date = data.date ?? new Date(`${data.yearMonth}-01T00:00:00`);
		return {
			id,
			category: data.category,
			date,
			yearMonth: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
			categoryTitle: { ja: data.category_title_ja, en: data.category_title_en },
			categoryDescription: { ja: data.category_description_ja, en: data.category_description_en },
			title: { ja: data.title_ja, en: data.title_en },
			url: data.url,
			Content: (await render(entry)).Content,
		};
	}));

	return byNewestDate(hobbies);
}

export async function loadHobbyCategories(): Promise<HobbyCategoryMetadata[]> {
	return byNewestDate((await getCollection('hobbyCategories')).map(({ data }) => ({
		category: data.category,
		date: data.date,
		title: { ja: data.title_ja, en: data.title_en },
		description: { ja: data.description_ja, en: data.description_en },
	})));
}

export async function loadPapersByResearchId(researchId: string): Promise<Paper[]> {
	return byNewestDate((await getCollection('papers'))
		.filter(({ data }) => data.researchId === researchId)
		.map(({ data }) => ({
			date: data.date,
			title: { ja: data.title_ja, en: data.title_en },
			authors: { ja: data.authors_ja, en: data.authors_en },
			conference: data.conference,
			award: data.award_ja ? { ja: data.award_ja, en: data.award_en } : undefined,
			externalUrl: data.externalUrl,
		})));
}

export async function loadWork(): Promise<WorkExperience[]> {
	return workByLatestEnd((await getCollection('work')).map(({ id, data }) => ({
		id,
		company: data.company,
		position: data.position,
		employmentType: data.employmentType,
		summary: data.summary,
		period: { startDate: data.startDate, endDate: data.endDate },
		website: data.website,
		projects: data.projects.map((project) => ({
			name: project.name,
			period: { startDate: project.startDate, endDate: project.endDate },
			position: project.position,
			role: project.role,
			teamSize: project.teamSize,
			summary: project.summary,
			responsibilities: project.responsibilities,
			technologies: project.technologies,
			articles: project.articles,
		})),
	})));
}

export function formatYearMonth(date: Date): string {
	return `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, '0')}`;
}
