import { randomBytes } from "node:crypto";

import {
	MediaType,
	PrismaClient,
	PublicationType,
	Role,
	TeamType,
} from "@prisma/client";
import bcrypt from "bcryptjs";

import { INWOLAG_CONTENT } from "./inwolag-content";
import { extractYoutubeId, youtubeThumbnailUrl } from "./youtube";

/**
 * By default the sync only adds what is missing, so edits made in the admin
 * panel survive a re-run. With `refresh` (SEED_REFRESH=true) the text of
 * seeded records is also reset to lib/inwolag-content.ts. Passwords, photos,
 * uploaded files, cover images, visibility flags and records that are not part
 * of the seed content are never touched in either mode.
 */
export interface SyncOptions {
	refresh?: boolean;
}

export const syncOptionsFromEnv = (): SyncOptions => ({
	refresh: process.env.SEED_REFRESH === "true",
});

const GENERIC_EVENT_SLUGS = [
	"women-in-tech-conference",
	"fundraising-gala-dinner",
];

const GENERIC_BLOG_POST_SLUGS = [
	"iwlag-launches-new-digital-literacy-program",
	"from-student-to-ceo-marias-journey",
	"upcoming-workshop-financial-planning-for-women-entrepreneurs",
	"guide-applying-for-educational-scholarships",
	"iwlag-partners-with-global-tech-company",
];

const BLOG_SETTINGS = {
	seoTitle: "News & Publications | INWOLAG",
	seoDescription:
		"Research, publications, and updates from Indigenous Women Legal Awareness Group (INWOLAG).",
};

/** Admin login. Separate from the public contact email, which can change. */
const ADMIN_EMAIL = "admin@inwolag.org.np";

/** Creates the admin once. An existing account, and its password, is left alone. */
async function ensureAdmin(prisma: PrismaClient) {
	const email = ADMIN_EMAIL;
	const existing = await prisma.user.findUnique({ where: { email } });
	if (existing) return existing;

	const envPassword = process.env.SEED_ADMIN_PASSWORD;
	const password = envPassword || randomBytes(12).toString("base64url");
	const admin = await prisma.user.create({
		data: {
			name: "INWOLAG Admin",
			email,
			password: await bcrypt.hash(password, 10),
			role: Role.ADMIN,
		},
	});

	if (!envPassword) {
		console.log(
			`Created admin ${email} with generated password: ${password}\nSave it now; it is not shown again.`,
		);
	}
	return admin;
}

export async function syncSiteSettings(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions = {},
) {
	const data = {
		siteName: INWOLAG_CONTENT.siteName,
		siteDescription: INWOLAG_CONTENT.siteDescription,
		contactEmail: INWOLAG_CONTENT.contactEmail,
	};

	if ((await prisma.siteSettings.count()) > 0) {
		if (refresh) await prisma.siteSettings.updateMany({ data });
		return;
	}

	await prisma.siteSettings.create({
		data: {
			...data,
			maintenanceMode: false,
			backupFrequency: "weekly",
			cacheLifetime: 3600,
			debugMode: false,
			emailNotifications: true,
			donationAlerts: true,
			volunteerAlerts: true,
			contactFormAlerts: true,
		},
	});
}

export async function syncBlog(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions = {},
) {
	const existing = await prisma.blogSettings.findFirst();
	if (!existing) {
		await prisma.blogSettings.create({ data: BLOG_SETTINGS });
	} else if (refresh) {
		await prisma.blogSettings.update({
			where: { id: existing.id },
			data: BLOG_SETTINGS,
		});
	}

	// Hide the template's demo content.
	await prisma.post.updateMany({
		where: { slug: { in: GENERIC_BLOG_POST_SLUGS } },
		data: { published: false, featured: false },
	});
}

export async function syncAbout(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions = {},
) {
	for (const section of INWOLAG_CONTENT.aboutSections) {
		const { type, order, title, subtitle, content } = section;
		const existing = await prisma.aboutSection.findFirst({
			where: { type, order },
		});
		if (!existing) {
			await prisma.aboutSection.create({
				data: { type, order, title, subtitle, content, active: true },
			});
		} else if (refresh) {
			await prisma.aboutSection.update({
				where: { id: existing.id },
				data: { title, subtitle, content },
			});
		}
	}

	for (const member of INWOLAG_CONTENT.teamMembers) {
		const { name, position, bio, order } = member;
		const teamType = member.teamType as TeamType;
		const existing = await prisma.teamMember.findFirst({ where: { name } });
		if (!existing) {
			await prisma.teamMember.create({
				data: { name, position, bio, order, teamType, active: true },
			});
		} else if (refresh) {
			await prisma.teamMember.update({
				where: { id: existing.id },
				data: { position, bio, order, teamType },
			});
		}
	}
}

export async function syncThematicAreas(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions = {},
) {
	for (const [order, area] of INWOLAG_CONTENT.thematicAreas.entries()) {
		const { slug, featured } = area;
		const text = {
			title: area.title,
			description: area.description,
			content: area.content,
			focus: area.focus,
			activities: area.activities,
			milestones: area.milestones,
			order,
		};
		await prisma.thematicArea.upsert({
			where: { slug },
			update: refresh ? text : {},
			create: { ...text, slug, featured, active: true },
		});
	}
}

async function syncPrograms(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions,
) {
	const category = await prisma.programCategory.upsert({
		where: { slug: "thematic-areas" },
		update: {},
		create: {
			name: "Thematic Areas",
			slug: "thematic-areas",
			description: "Core thematic areas of INWOLAG's work.",
		},
	});

	for (const area of INWOLAG_CONTENT.thematicAreas) {
		const { slug, title, description, content, featured } = area;
		await prisma.program.upsert({
			where: { slug },
			update: refresh ? { title, description, content } : {},
			create: {
				slug,
				title,
				description,
				content,
				featured,
				active: true,
				categoryId: category.id,
			},
		});
	}
}

async function syncPublications(
	prisma: PrismaClient,
	{ refresh = false }: SyncOptions,
) {
	for (const publication of INWOLAG_CONTENT.publications) {
		const { slug, title, description, authorName, featured } = publication;
		const text = {
			title,
			description,
			authorName,
			type: publication.type as PublicationType,
			publishedAt: publication.publishedAt
				? new Date(publication.publishedAt)
				: null,
		};
		// Also match on title: older admin edits regenerated the slug.
		const existing = await prisma.publication.findFirst({
			where: { OR: [{ slug }, { title }] },
		});
		if (!existing) {
			await prisma.publication.create({
				data: { ...text, slug, fileUrl: "", featured, published: true },
			});
		} else if (refresh) {
			await prisma.publication.update({
				where: { id: existing.id },
				data: text,
			});
		}
	}
}

async function syncMedia(prisma: PrismaClient, authorId: string) {
	for (const [index, link] of INWOLAG_CONTENT.mediaLinks.entries()) {
		const slug = `inwolag-media-${extractYoutubeId(link)}`;
		await prisma.media.upsert({
			where: { slug },
			update: {},
			create: {
				slug,
				title: `INWOLAG Media Coverage ${String(index + 1).padStart(2, "0")}`,
				description:
					"Video coverage and features on INWOLAG's work with Indigenous women across Nepal.",
				mediaUrl: link,
				mediaType: MediaType.VIDEO,
				thumbnail: youtubeThumbnailUrl(link),
				featured: index < 3,
				published: true,
				publishedAt: new Date(),
				authorId,
			},
		});
	}
}

export async function syncInwolagContent(
	prisma: PrismaClient,
	options: SyncOptions = syncOptionsFromEnv(),
) {
	const admin = await ensureAdmin(prisma);

	await syncSiteSettings(prisma, options);
	await syncBlog(prisma, options);
	await syncAbout(prisma, options);
	await syncThematicAreas(prisma, options);
	await syncPrograms(prisma, options);
	await syncPublications(prisma, options);
	await syncMedia(prisma, admin.id);

	await prisma.event.updateMany({
		where: { slug: { in: GENERIC_EVENT_SLUGS } },
		data: { published: false },
	});

	return {
		adminEmail: admin.email,
		refreshedExistingText: options.refresh ?? false,
		aboutSections: INWOLAG_CONTENT.aboutSections.length,
		teamMembers: INWOLAG_CONTENT.teamMembers.length,
		thematicAreas: INWOLAG_CONTENT.thematicAreas.length,
		programs: INWOLAG_CONTENT.thematicAreas.length,
		publications: INWOLAG_CONTENT.publications.length,
		media: INWOLAG_CONTENT.mediaLinks.length,
	};
}
