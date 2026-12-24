import { POSTS_DIR, pruneLegacySamplePosts, seedPosts } from "./posts.js";
import { gitBlobSha } from "./repo.js";
import {
	FOOTER_FILE,
	JSON_SETTING_FILES,
	mergeSettingDefaults,
	serializeSetting,
} from "./settings.js";

function collectWebpUploadPaths(value, result) {
	if (typeof value === "string") {
		const match = /^\/uploads\/([^/]+)\.webp$/i.exec(value);
		if (match) result.set(match[1].toLowerCase(), value);
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) collectWebpUploadPaths(item, result);
		return;
	}
	if (value && typeof value === "object") {
		for (const item of Object.values(value)) {
			collectWebpUploadPaths(item, result);
		}
	}
}

function rewriteLegacyBrandStrings(value) {
	if (typeof value === "string") {
		let mapped = value;
		if (mapped === "assets/images/logo/firefly-light.png") {
			mapped = "assets/images/logo/chunqiu-light.png";
		} else if (mapped === "assets/images/logo/firefly-dark.png") {
			mapped = "assets/images/logo/chunqiu-dark.png";
		} else {
			mapped = mapped
				.replace(
					/^\/favicon\/(?:favicon-)?(light|dark)-(\d+)\.png$/i,
					"/favicon/chunqiu-$1-$2.png",
				)
				.replace(
					/^\/favicon\/(?:firefly|favicon)-(\d+)\.png$/i,
					"/favicon/chunqiu-$1.png",
				);
		}
		return { value: mapped, changed: mapped !== value };
	}
	if (Array.isArray(value)) {
		let changed = false;
		const items = value.map((item) => {
			const result = rewriteLegacyBrandStrings(item);
			if (result.changed) changed = true;
			return result.value;
		});
		return { value: changed ? items : value, changed };
	}
	if (value && typeof value === "object") {
		let changed = false;
		const output = {};
		for (const [key, item] of Object.entries(value)) {
			const result = rewriteLegacyBrandStrings(item);
			if (result.changed) changed = true;
			output[key] = result.value;
		}
		return { value: changed ? output : value, changed };
	}
	return { value, changed: false };
}

function rewriteLegacyUploadPaths(value, webpByStem) {
	if (typeof value === "string") {
		const match = /^\/uploads\/([^/]+)\.(?:png|jpe?g)$/i.exec(value);
		const replacement = match ? webpByStem.get(match[1].toLowerCase()) : null;
		return replacement
			? { value: replacement, changed: true }
			: { value, changed: false };
	}
	if (Array.isArray(value)) {
		let changed = false;
		const items = value.map((item) => {
			const result = rewriteLegacyUploadPaths(item, webpByStem);
			if (result.changed) changed = true;
			return result.value;
		});
		return { value: changed ? items : value, changed };
	}
	if (value && typeof value === "object") {
		let changed = false;
		const output = {};
		for (const [key, item] of Object.entries(value)) {
			const result = rewriteLegacyUploadPaths(item, webpByStem);
			if (result.changed) changed = true;
			output[key] = result.value;
		}
		return { value: changed ? output : value, changed };
	}
	return { value, changed: false };
}

async function seedRepoBaselines(db, repoClient) {
	const paths = new Set([...Object.values(JSON_SETTING_FILES), FOOTER_FILE]);
	for (const row of db.listPostTexts()) {
		if (row?.path) paths.add(`${POSTS_DIR}/${row.path}`);
	}
	for (const row of db.listMedia()) {
		if (row?.filename) paths.add(`public/uploads/${row.filename}`);
	}
	const entries = await repoClient.listBlobEntries();
	for (const entry of entries) {
		if (entry?.path) paths.add(entry.path);
	}
	const missing = [...paths].filter((item) => db.getBaseline(item) === null);
	if (!missing.length) return;
	const revisions = await repoClient.getFileRevisions(missing);
	for (const [filePath, revision] of Object.entries(revisions)) {
		if (db.getBaseline(filePath) === null && revision) {
			db.setBaseline(filePath, revision);
		}
	}
}

export async function seedFromRepo(db, repoClient) {
	const templates = {};
	for (const [key, filePath] of Object.entries(JSON_SETTING_FILES)) {
		const text = await repoClient.getFileText(filePath);
		if (text === null) {
			throw new Error(
				`仓库缺少配置文件 ${filePath}，请先把最新代码推送到 GitHub`,
			);
		}
		let parsed;
		try {
			parsed = JSON.parse(text);
		} catch {
			throw new Error(`${filePath} 不是有效的 JSON`);
		}
		templates[key] = parsed;
		const stored = db.getSetting(key);
		if (stored === null) {
			db.setSetting(key, serializeSetting(key, parsed));
			continue;
		}
		try {
			const existing = JSON.parse(stored);
			let merged = mergeSettingDefaults(parsed, existing);
			const webpByStem = new Map();
			collectWebpUploadPaths(parsed, webpByStem);
			if (webpByStem.size) {
				merged = rewriteLegacyUploadPaths(merged, webpByStem).value;
			}
			if (key === "site") {
				merged = rewriteLegacyBrandStrings(merged).value;
				if (
					merged.navbar?.logo &&
					!merged.navbar.logo.value &&
					parsed.navbar?.logo?.value
				) {
					merged.navbar.logo.value = parsed.navbar.logo.value;
				}
				if (
					merged.navbar?.logo &&
					(!merged.navbar.logo.alt || merged.navbar.logo.alt === "🍀") &&
					parsed.navbar?.logo?.alt
				) {
					merged.navbar.logo.alt = parsed.navbar.logo.alt;
				}
				if (
					Array.isArray(merged.favicon) &&
					merged.favicon.every(
						(item) =>
							!item.src ||
							/^\/favicon\/(?:firefly|favicon|chunqiu)-32\.png$/i.test(
								item.src,
							),
					) &&
					Array.isArray(parsed.favicon) &&
					parsed.favicon.some((item) => item.theme)
				) {
					merged.favicon = parsed.favicon;
				}
				if (Array.isArray(merged.favicon)) {
					merged.favicon = merged.favicon.map((item) => ({
						src: item.src ?? "",
						theme: item.theme ?? "",
						sizes: item.sizes ?? "",
					}));
				}
			}
			if (key === "announcement") {
				if (existing.content === "欢迎来到我的博客！这是一则示例公告。") {
					merged.content = parsed.content;
					merged.title = parsed.title;
					merged.icon = parsed.icon;
					merged.link = parsed.link;
				}
			}
			if (key === "wallpaper") {
				const mergedHomeText = merged.common?.homeText;
				const parsedHomeText = parsed.common?.homeText;
				if (mergedHomeText?.title === "太阳之所以伟大，是因为连尘埃都能照亮") {
					mergedHomeText.title = parsedHomeText?.title;
				}
				const legacyWallpaperLinkUrls = new Set([
					"https://github.com/CuteLeaf/Firefly",
					"mailto:xiaye@msn.com",
					"https://blog.cuteleaf.cn/sponsor/",
				]);
				if (
					Array.isArray(mergedHomeText?.links) &&
					mergedHomeText.links.some((link) =>
						legacyWallpaperLinkUrls.has(link?.url),
					)
				) {
					mergedHomeText.links = parsedHomeText?.links;
				}
				if (
					merged.common?.dimOpacity === 0.2 &&
					parsed.common?.dimOpacity === 0.28
				) {
					merged.common.dimOpacity = 0.28;
				}
				if (
					(merged.banner?.position === "0% 20%" ||
						merged.banner?.position === "50% 22%") &&
					parsed.banner?.position === "50% 0%"
				) {
					merged.banner.position = "50% 0%";
				}
			}
			if (JSON.stringify(merged) !== JSON.stringify(existing)) {
				db.setSetting(key, serializeSetting(key, merged));
			}
		} catch {
			db.setSetting(key, serializeSetting(key, parsed));
		}
	}
	const footer = await repoClient.getFileText(FOOTER_FILE);
	if (footer === null) {
		throw new Error(`仓库缺少配置文件 ${FOOTER_FILE}`);
	}
	if (db.getSetting("footer") === null) {
		db.setSetting("footer", footer);
	}
	await seedPosts(db, repoClient);
	pruneLegacySamplePosts(db);
	await seedRepoBaselines(db, repoClient);
	return templates;
}

export class SyncService {
	constructor({ db, repoClient, config }) {
		this.db = db;
		this.repo = repoClient;
		this.config = config;
		this.flushing = null;
	}

	getLastSync() {
		const raw = this.db.getMeta("last_sync");
		if (!raw) return null;
		try {
			return JSON.parse(raw);
		} catch {
			return null;
		}
	}

	status() {
		return {
			mode: this.repo.mode,
			repo: this.repo.mode === "github" ? this.config.github.repo : null,
			branch: this.repo.mode === "github" ? this.config.github.branch : null,
			pending: this.db.outboxRows().length,
			lastSync: this.getLastSync(),
		};
	}

	queuedStatus() {
		return {
			ok: true,
			queued: true,
			pending: this.db.outboxRows().length,
			lastSync: this.getLastSync(),
		};
	}

	async flush() {
		if (this.flushing) return this.flushing;
		this.flushing = this._drain().finally(() => {
			this.flushing = null;
		});
		return this.flushing;
	}

	async _drain() {
		let result = {
			ok: true,
			synced: false,
			pending: this.db.outboxRows().length,
			lastSync: this.getLastSync(),
		};
		for (let index = 0; index < 20 && this.db.outboxRows().length; index++) {
			result = await this._flush();
		}
		result.pending = this.db.outboxRows().length;
		return result;
	}

	async _flush() {
		const rows = this.db.outboxRows();
		if (!rows.length) {
			return {
				ok: true,
				synced: false,
				pending: 0,
				lastSync: this.getLastSync(),
			};
		}
		const puts = {};
		const deletes = new Set();
		let message = "chore: 后台更新站点内容";
		for (const row of rows) {
			if (row.action === "put") {
				puts[row.path] = Buffer.from(row.content);
				deletes.delete(row.path);
			} else {
				delete puts[row.path];
				deletes.add(row.path);
			}
			if (row.message) message = row.message;
		}
		const affectedPaths = [...new Set([...Object.keys(puts), ...deletes])];
		const remoteRevisions = await this.repo.getFileRevisions(affectedPaths);
		const conflicts = affectedPaths.filter(
			(filePath) =>
				(remoteRevisions[filePath] ?? null) !== this.db.getBaseline(filePath),
		);
		if (conflicts.length) {
			const error = new Error(
				`检测到远端文件已被外部修改，已取消本次同步：${conflicts.slice(0, 5).join("、")}${conflicts.length > 5 ? " 等" : ""}。请先重新加载后台并确认改动后再同步。`,
			);
			error.code = "CONFLICT";
			throw error;
		}
		const result = await this.repo.commit({
			message,
			puts,
			deletes: [...deletes],
		});
		this.db.deleteOutboxRows(rows.map((row) => row.id));
		if (result.skipped) {
			return {
				ok: true,
				synced: false,
				pending: this.db.outboxRows().length,
				lastSync: this.getLastSync(),
			};
		}
		for (const [filePath, content] of Object.entries(puts)) {
			this.db.setBaseline(filePath, gitBlobSha(content));
		}
		for (const filePath of deletes) {
			this.db.deleteBaseline(filePath);
		}
		const uploads = Object.keys(puts)
			.filter((filePath) => filePath.startsWith("public/uploads/"))
			.map((filePath) => filePath.slice("public/uploads/".length));
		if (uploads.length) this.db.markMediaSynced(uploads);
		const lastSync = {
			at: new Date().toISOString(),
			message,
			sha: result.sha || null,
			url: result.url || null,
			mode: this.repo.mode,
		};
		this.db.setMeta("last_sync", JSON.stringify(lastSync));
		return {
			ok: true,
			synced: true,
			pending: 0,
			commit: result.sha ? result : null,
			lastSync,
		};
	}

	async attemptFlush() {
		try {
			return await this.flush();
		} catch (error) {
			return {
				ok: false,
				synced: false,
				pending: this.db.outboxRows().length,
				error: error.message || String(error),
				code: error.code || "SYNC_FAILED",
				conflict: error.code === "CONFLICT",
				timeout: error.code === "ETIMEDOUT",
				lastSync: this.getLastSync(),
			};
		}
	}
}
