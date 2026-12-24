// 由后台「项目」管理，源数据在 ./generated/projects.json。
import generated from "./generated/projects.json";

export type ProjectLinkItem = {
	label: string;
	icon: string;
	value: string;
};

export type ProjectItem = {
	slug: string;
	title: string;
	published: string;
	draft: boolean;
	order: number;
	description: string;
	image: string;
	tags: string[];
	link: ProjectLinkItem[];
	status: string;
	lang: string;
	body: string;
};

type RawProjectItem = {
	slug?: string;
	title?: string;
	published?: string;
	draft?: boolean;
	order?: number;
	description?: string;
	image?: string;
	tags?: string[];
	link?: Array<{ label?: string; icon?: string; value?: string }>;
	status?: string;
	lang?: string;
	body?: string;
};

const raw = generated as {
	title?: string;
	description?: string;
	items?: RawProjectItem[];
};

export const projectsPageConfig: { title: string; description: string } = {
	title: raw.title ?? "",
	description: raw.description ?? "",
};

function sanitizeSlug(source: string, index: number): string {
	const slug = source
		.trim()
		.toLowerCase()
		.replace(/[^\p{L}\p{N}]+/gu, "-")
		.replace(/^-+|-+$/g, "");
	return slug || `project-${index + 1}`;
}

// 项目数据（来自 src/config/generated/projects.json，可在后台编辑）
export const projectItems: ProjectItem[] = (raw.items ?? [])
	.map((item, index) => ({
		slug: sanitizeSlug(item.slug || item.title || "", index),
		title: item.title?.trim() ?? "",
		published: item.published ?? "",
		draft: item.draft === true,
		order: Number.isFinite(item.order) ? Number(item.order) : 0,
		description: item.description ?? "",
		image: item.image ?? "",
		tags: item.tags ?? [],
		link: (item.link ?? []).map((link) => ({
			label: link.label ?? "",
			icon: link.icon ?? "",
			value: link.value ?? "",
		})),
		status: item.status ?? "",
		lang: item.lang ?? "",
		body: item.body ?? "",
	}))
	.filter((item) => item.title !== "");

export function getSortedProjectItems(): ProjectItem[] {
	const items = import.meta.env.PROD
		? projectItems.filter((item) => !item.draft)
		: projectItems;
	return [...items].sort((a, b) => {
		if (b.order !== a.order) return b.order - a.order;
		const timeA = Date.parse(a.published) || 0;
		const timeB = Date.parse(b.published) || 0;
		if (timeB !== timeA) return timeB - timeA;
		return a.title.localeCompare(b.title);
	});
}
