import { parse as parseYaml, stringify as stringifyYaml } from "yaml";

export const POSTS_DIR = "src/content/posts";

const MANAGED_KEYS = new Set([
	"title",
	"slug",
	"published",
	"description",
	"image",
	"tags",
	"category",
	"pinned",
	"draft",
	"hidden",
	"lang",
]);

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function nowIso() {
	return new Date().toISOString();
}

function today() {
	const date = new Date();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${date.getFullYear()}-${month}-${day}`;
}

function toYamlSafe(value) {
	if (value instanceof Date) return value.toISOString().slice(0, 10);
	if (Array.isArray(value)) return value.map(toYamlSafe);
	if (value && typeof value === "object") {
		const result = {};
		for (const [key, item] of Object.entries(value)) {
			result[key] = toYamlSafe(item);
		}
		return result;
	}
	return value;
}

function normalizeDate(value) {
	if (value instanceof Date) return value.toISOString().slice(0, 10);
	if (typeof value !== "string") return "";
	const trimmed = value.trim();
	const match = /^(\d{4}-\d{2}-\d{2})/.exec(trimmed);
	if (!match) return "";
	const candidate = match[1];
	if (Number.isNaN(Date.parse(`${candidate}T00:00:00Z`))) return "";
	return candidate;
}

export function defaultSlugFromPath(relativePath) {
	let slug = relativePath.replace(/\.(md|mdx)$/i, "");
	if (slug.endsWith("/index")) slug = slug.slice(0, -"/index".length);
	return slug || "post";
}

function frontmatterRegex() {
	return /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
}

export function parsePostFile(relativePath, text) {
	const match = frontmatterRegex().exec(text);
	if (!match) {
		throw new Error(`${relativePath} 缺少有效的 frontmatter`);
	}
	const data = parseYaml(match[1]) || {};
	if (typeof data !== "object" || Array.isArray(data)) {
		throw new Error(`${relativePath} 的 frontmatter 不是对象`);
	}
	const extra = {};
	for (const [key, value] of Object.entries(data)) {
		if (!MANAGED_KEYS.has(key)) extra[key] = toYamlSafe(value);
	}
	let content = text.slice(match[0].length);
	content = content.replace(/^\r?\n/, "");
	const tags = Array.isArray(data.tags)
		? data.tags.map((tag) => String(tag))
		: [];
	const timestamp = nowIso();
	return {
		path: relativePath,
		title: typeof data.title === "string" ? data.title : "",
		slug:
			typeof data.slug === "string" && data.slug.trim()
				? data.slug.trim()
				: defaultSlugFromPath(relativePath),
		published: normalizeDate(data.published),
		description: typeof data.description === "string" ? data.description : "",
		image: typeof data.image === "string" ? data.image : "",
		tags,
		category: typeof data.category === "string" ? data.category : "",
		pinned: Boolean(data.pinned),
		draft: Boolean(data.draft),
		hidden: Boolean(data.hidden),
		lang: typeof data.lang === "string" ? data.lang : "",
		extra,
		content,
		createdAt: timestamp,
		updatedAt: timestamp,
	};
}

export function serializePostFile(post) {
	const frontmatter = {
		title: post.title,
		published: post.published,
		description: post.description || "",
		image: post.image || "",
		tags: post.tags || [],
		category: post.category || "",
		pinned: Boolean(post.pinned),
		draft: Boolean(post.draft),
		hidden: Boolean(post.hidden),
		lang: post.lang || "",
		slug: post.slug || defaultSlugFromPath(post.path),
	};
	for (const [key, value] of Object.entries(post.extra || {})) {
		if (!MANAGED_KEYS.has(key)) frontmatter[key] = value;
	}
	const yaml = stringifyYaml(frontmatter, { lineWidth: 0 });
	const content = post.content || "";
	const body =
		content.endsWith("\n") || content === "" ? content : `${content}\n`;
	return `---\n${yaml}---\n\n${body}`;
}

export function validatePostPath(rawPath) {
	if (typeof rawPath !== "string") throw new Error("文章路径不能为空");
	let relative = rawPath.trim().replace(/^\/+/, "");
	if (!relative) throw new Error("文章路径不能为空");
	if (relative.includes("\\")) throw new Error("文章路径不能包含反斜杠");
	if (relative.length > 140) throw new Error("文章路径过长");
	if (!/\.(md|mdx)$/i.test(relative)) relative += ".md";
	if (
		relative.split("/").some((part) => !part || part === "." || part === "..")
	) {
		throw new Error("文章路径不合法");
	}
	if (!/^[\p{L}\p{N}_.\-/]+$/u.test(relative)) {
		throw new Error("文章路径只能包含文字、数字、点、横线、下划线和 /");
	}
	return relative;
}

export function normalizePostInput(input, options = {}) {
	const existing = options.existing || null;
	const isCreate = Boolean(options.isCreate);
	const source = input && typeof input === "object" ? input : {};
	const path = isCreate
		? validatePostPath(source.path ?? source.filename)
		: existing?.path;
	if (!path) throw new Error("缺少文章路径");
	if (!existing && isCreate === false) throw new Error("文章不存在");

	let title = existing?.title ?? "";
	if (source.title !== undefined || isCreate) {
		if (typeof source.title !== "string") throw new Error("文章标题应为字符串");
		title = source.title.trim();
	}
	if (!title) throw new Error("文章标题不能为空");

	let slug = existing?.slug ?? "";
	if (source.slug !== undefined) {
		if (typeof source.slug !== "string") throw new Error("slug 应为字符串");
		slug = source.slug.trim();
	}
	if (!slug) slug = defaultSlugFromPath(path);

	let published = existing?.published ?? "";
	if (source.published !== undefined || isCreate) {
		published = normalizeDate(source.published || today());
	}
	if (!published || !DATE_RE.test(published)) {
		throw new Error("发布日期应为 YYYY-MM-DD");
	}

	const readString = (key, fallback) => {
		if (source[key] === undefined)
			return existing ? (existing[key] ?? fallback) : fallback;
		if (typeof source[key] !== "string") throw new Error(`${key} 应为字符串`);
		return source[key];
	};

	const description = readString("description", "");
	const image = readString("image", "");
	const category = readString("category", "");
	const lang = readString("lang", "");

	let tags = existing?.tags ?? [];
	if (source.tags !== undefined) {
		if (Array.isArray(source.tags)) {
			tags = source.tags.map((tag) => String(tag).trim()).filter(Boolean);
		} else if (typeof source.tags === "string") {
			tags = source.tags
				.split(",")
				.map((tag) => tag.trim())
				.filter(Boolean);
		} else {
			throw new Error("tags 应为字符串数组");
		}
	}

	let pinned = existing?.pinned ?? false;
	if (source.pinned !== undefined) {
		if (typeof source.pinned !== "boolean")
			throw new Error("pinned 应为布尔值");
		pinned = source.pinned;
	}
	let draft = existing?.draft ?? false;
	if (source.draft !== undefined) {
		if (typeof source.draft !== "boolean") throw new Error("draft 应为布尔值");
		draft = source.draft;
	}
	let hidden = existing?.hidden ?? false;
	if (source.hidden !== undefined) {
		if (typeof source.hidden !== "boolean")
			throw new Error("hidden 应为布尔值");
		hidden = source.hidden;
	}

	let content = existing?.content ?? "";
	if (source.content !== undefined) {
		if (typeof source.content !== "string")
			throw new Error("content 应为字符串");
		content = source.content.replace(/\r\n/g, "\n");
	}

	return {
		path,
		title,
		slug,
		published,
		description,
		image,
		tags,
		category,
		pinned,
		draft,
		hidden,
		lang,
		extra: existing?.extra || {},
		content,
		createdAt: existing?.createdAt || nowIso(),
		updatedAt: nowIso(),
	};
}

export function rowToPost(row, { includeContent = true } = {}) {
	if (!row) return null;
	const post = {
		path: row.path,
		title: row.title,
		slug: row.slug,
		published: row.published,
		description: row.description,
		image: row.image,
		tags: JSON.parse(row.tags_json || "[]"),
		category: row.category,
		pinned: Boolean(row.pinned),
		draft: Boolean(row.draft),
		hidden: Boolean(row.hidden),
		lang: row.lang,
		extra: JSON.parse(row.extra_json || "{}"),
		createdAt: row.created_at,
		updatedAt: row.updated_at,
	};
	if (includeContent) post.content = row.content;
	return post;
}

export function listPostSummaries(db) {
	return db.listPosts().map((row) => rowToPost(row, { includeContent: false }));
}

const LEGACY_SAMPLE_POST_PATHS = [
	"code-examples.md",
	"encrypted-demo.md",
	"firefly.md",
	"markdown-extended.md",
	"markdown-mermaid.md",
	"markdown-plantuml.md",
	"markdown-tutorial.md",
	"video.md",
	"mdx-example.mdx",
	"guide/index.md",
	"guide/firefly-layout-system.md",
	"guide/firefly-wiki-link.md",
];

export function pruneLegacySamplePosts(db) {
	const samplePrefix = "src/content/posts/";
	let removed = 0;
	for (const relativePath of LEGACY_SAMPLE_POST_PATHS) {
		const post = db.getPost(relativePath);
		if (!post) continue;
		if (post.category !== "文章示例" && post.category !== "博客指南") {
			continue;
		}
		db.deletePost(relativePath);
		const fullPath = samplePrefix + relativePath;
		const outboxRow = db.getOutboxByPath(fullPath);
		if (outboxRow) db.deleteOutboxRows([outboxRow.id]);
		removed += 1;
	}
	return removed;
}

export async function seedPosts(db, repoClient) {
	if (db.getMeta("posts_seeded") === "1") return 0;
	const files = await repoClient.listPostFiles();
	let count = 0;
	for (const file of files) {
		if (db.getPost(file.path)) continue;
		const post = parsePostFile(file.path, file.content);
		db.insertPost(post);
		count += 1;
	}
	db.setMeta("posts_seeded", "1");
	return count;
}
