import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const profile = defineCollection({
	loader: glob({ pattern: 'profile.md', base: './src/contents' }),
	schema: z.object({
		seo: z.object({
			title: z.object({ ja: z.string(), en: z.string() }),
			description: z.object({ ja: z.string(), en: z.string() }),
		}),
		avatar: z.string().optional(),
		profile: z.object({
			name: z.object({ ja: z.string(), en: z.string() }),
			department: z.object({ ja: z.string(), en: z.string() }),
			headline: z.object({ ja: z.string(), en: z.string() }),
			bio: z.object({ ja: z.string(), en: z.string() }),
		}),
		contact: z.object({
			email: z.object({ user: z.string(), domain: z.string() }),
		}),
		socialLinks: z.object({
			github: z.string(),
			atcoder: z
				.object({
					url: z.string(),
					rank: z.string(),
				})
				.optional(),
			zenn: z.string().optional(),
		}),
		certifications: z.array(
			z.object({
				date: z.coerce.date(),
				name: z.object({ ja: z.string(), en: z.string() }),
			}),
		),
		recognitions: z.array(
			z.object({
				date: z.coerce.date(),
				title: z.object({ ja: z.string(), en: z.string() }),
				links: z.array(z.string()).optional(),
			}),
		),
	}),
});

const research = defineCollection({
	loader: glob({ pattern: '**/research.md', base: './src/contents/academic' }),
	schema: z.object({
		id: z.string(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		summary_ja: z.string(),
		summary_en: z.string().optional(),
		image_ja: z.string().optional(),
		image_en: z.string().optional(),
		startDate: z.coerce.date(),
		endDate: z.coerce.date().optional(),
	}),
});

const papers = defineCollection({
	loader: glob({ pattern: '**/papers/*.md', base: './src/contents/academic' }),
	schema: z.object({
		date: z.coerce.date(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		authors_ja: z.string(),
		authors_en: z.string().optional(),
		conference: z.string(),
		researchId: z.string(),
		award_ja: z.string().optional(),
		award_en: z.string().optional(),
		externalUrl: z.string().optional(),
	}),
});

const developments = defineCollection({
	loader: glob({ pattern: '{**/project.md,projects/app-development/*.md}', base: './src/contents' }),
	schema: z.object({
		id: z.string(),
		area: z.enum(['academic', 'app-development']),
		startDate: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		name_ja: z.string(),
		name_en: z.string().optional(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		summary_ja: z.string().optional(),
		summary_en: z.string().optional(),
		image_ja: z.string().optional(),
		image_en: z.string().optional(),
		repository: z.string().optional(),
		links: z.array(z.string()).optional(),
		awards: z.array(
			z.object({
				title_ja: z.string(),
				title_en: z.string().optional(),
			}),
		).default([]),
	}),
});

const awards = defineCollection({
	loader: glob({ pattern: '**/awards/*.md', base: './src/contents' }),
	schema: z.object({
		date: z.coerce.date(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		links: z.array(z.string()).optional(),
	}),
});

const education = defineCollection({
	loader: glob({ pattern: '*/index.md', base: './src/contents/academic' }),
	schema: z.object({
		startDate: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		institution_ja: z.string(),
		institution_en: z.string().optional(),
		affiliation_ja: z.string(),
		affiliation_en: z.string().optional(),
		laboratory: z
			.object({
				name_ja: z.string(),
				name_en: z.string().optional(),
			})
			.optional(),
	}),
});

const work = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/contents/work' }),
	schema: z.object({
		company: z.object({ ja: z.string(), en: z.string() }),
		startDate: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		website: z.string().optional(),
		position: z.object({ ja: z.string(), en: z.string() }),
		employmentType: z.object({ ja: z.string(), en: z.string() }).optional(),
		summary: z.object({ ja: z.string(), en: z.string() }),
		projects: z.array(
			z.object({
				name: z.object({ ja: z.string(), en: z.string() }),
				startDate: z.coerce.date(),
				endDate: z.coerce.date().optional(),
				position: z.object({ ja: z.string(), en: z.string() }).optional(),
				role: z.object({ ja: z.string(), en: z.string() }).optional(),
				teamSize: z.object({ ja: z.string(), en: z.string() }).optional(),
				summary: z.object({ ja: z.string(), en: z.string() }),
				responsibilities: z
					.array(z.object({ ja: z.string(), en: z.string() }))
					.default([]),
				technologies: z.array(z.string()).default([]),
				articles: z
					.array(
						z.object({
							title: z.string(),
							url: z.string(),
						}),
					)
					.default([]),
			}),
		).default([]),
	}),
});

const talks = defineCollection({
	loader: glob({ pattern: '**/announcements/*.md', base: './src/contents/academic' }),
	schema: z.object({
		date: z.coerce.date(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		event: z.string(),
		url: z.string(),
	}),
});

const hobbies = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/contents/hobbies' }),
	schema: z
		.object({
			category: z.enum(['machine-learning-study', 'technical-writing']),
			date: z.coerce.date().optional(),
			yearMonth: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/).optional(),
			category_title_ja: z.string(),
			category_title_en: z.string().optional(),
			category_description_ja: z.string(),
			category_description_en: z.string().optional(),
			title_ja: z.string(),
			title_en: z.string().optional(),
			url: z.string().url().optional(),
		})
		.refine(({ date, yearMonth }) => date !== undefined || yearMonth !== undefined, {
			message: 'date または yearMonth のいずれかを指定してください。',
		})
		.refine(({ date, yearMonth }) => date === undefined || yearMonth === undefined, {
			message: 'date と yearMonth は同時に指定できません。',
		}),
});

const hobbyCategories = defineCollection({
	loader: glob({ pattern: '*.md', base: './src/contents/hobby-categories' }),
	schema: z.object({
		category: z.enum(['machine-learning-study', 'technical-writing', 'app-development']),
		date: z.coerce.date(),
		title_ja: z.string(),
		title_en: z.string().optional(),
		description_ja: z.string(),
		description_en: z.string().optional(),
	}),
});

export const collections = { profile, research, papers, developments, awards, education, work, talks, hobbies, hobbyCategories };
