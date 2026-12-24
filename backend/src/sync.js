import path from "node:path";
import { EXT_MIME } from "./media.js";
import {
	POSTS_DIR,
	parsePostFile,
	pruneLegacySamplePosts,
	seedPosts,
} from "./posts.js";
import { gitBlobSha } from "./repo.js";
import {
	FOOTER_FILE,
	JSON_SETTING_FILES,
	mergeSettingDefaults,
	serializeSetting,
	validateSetting,
} from "./settings.js";

function settingKeyForPath(filePath) {
	if (filePath === FOOTER_FILE) return "footer";
	for (const [key, value] of Object.entries(JSON_SETTING_FILES)) {
		if (value === filePath) return key;
	}
	return null;
}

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

function legacyHueToRgb(hue) {
	const normalized = (((Number(hue) % 360) + 360) % 360) / 60;
	const saturation = 0.78;
	const value = 0.86;
	const chroma = value * saturation;
	const x = chroma * (1 - Math.abs((normalized % 2) - 1));
	const m = value - chroma;
	let r = 0;
	let g = 0;
	let b = 0;
	if (normalized < 1) {
		r = chroma;
		g = x;
	} else if (normalized < 2) {
		r = x;
		g = chroma;
	} else if (normalized < 3) {
		g = chroma;
		b = x;
	} else if (normalized < 4) {
		g = x;
		b = chroma;
	} else if (normalized < 5) {
		r = x;
		b = chroma;
	} else {
		r = chroma;
		b = x;
	}
	return {
		r: Math.round((r + m) * 255),
		g: Math.round((g + m) * 255),
		b: Math.round((b + m) * 255),
	};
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
				const legacyTheme = existing.themeColor;
				if (
					legacyTheme &&
					(legacyTheme.hue !== undefined || legacyTheme.autoHue !== undefined)
				) {
					if (!legacyTheme.rgb && Number.isFinite(Number(legacyTheme.hue))) {
						merged.themeColor.rgb = legacyHueToRgb(legacyTheme.hue);
					}
					if (legacyTheme.autoHue !== undefined) {
						merged.themeColor.autoColor = Boolean(legacyTheme.autoHue);
					}
					delete merged.themeColor.hue;
					delete merged.themeColor.autoHue;
				}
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

	async getConflicts() {
		const rows = this.db.outboxRows();
		if (!rows.length) return { ok: true, pending: 0, conflicts: [] };
		const lastActionByPath = new Map();
		for (const row of rows) lastActionByPath.set(row.path, row.action);
		const paths = [...lastActionByPath.keys()];
		const remoteRevisions = await this.repo.getFileRevisions(paths);
		const conflicts = [];
		for (const filePath of paths) {
			const baseline = this.db.getBaseline(filePath);
			const remote = remoteRevisions[filePath] ?? null;
			if (baseline !== remote) {
				conflicts.push({
					path: filePath,
					action: lastActionByPath.get(filePath),
					baseline,
					remote,
				});
			}
		}
		return { ok: true, pending: rows.length, conflicts };
	}

	async _applyRemoteState(filePath, buffer) {
		const settingKey = settingKeyForPath(filePath);
		if (settingKey) {
			if (!buffer) {
				this.db.deleteSetting(settingKey);
				return;
			}
			const text = buffer.toString("utf8");
			if (settingKey === "footer") {
				this.db.setSetting("footer", text);
				return;
			}
			let parsed;
			try {
				parsed = JSON.parse(text);
				parsed = validateSetting(settingKey, parsed, parsed);
			} catch (error) {
				const invalid = new Error(
					`远端 ${filePath} 内容无效，无法拉取：${error.message}`,
				);
				invalid.status = 422;
				throw invalid;
			}
			this.db.setSetting(settingKey, serializeSetting(settingKey, parsed));
			return;
		}

		if (filePath.startsWith(`${POSTS_DIR}/`)) {
			const relativePath = filePath.slice(POSTS_DIR.length + 1);
			if (!buffer) {
				this.db.deletePost(relativePath);
				return;
			}
			const post = parsePostFile(relativePath, buffer.toString("utf8"));
			const existing = this.db.getPost(relativePath);
			if (existing) this.db.updatePost(relativePath, post);
			else this.db.insertPost(post);
			return;
		}

		if (filePath.startsWith("public/uploads/")) {
			const filename = filePath.slice("public/uploads/".length);
			const existing = this.db.getMedia(filename);
			if (!buffer) {
				this.db.deleteMedia(filename);
				return;
			}
			const ext = path.posix.extname(filename).toLowerCase();
			const createdAt = existing?.created_at || new Date().toISOString();
			if (existing) this.db.deleteMedia(filename);
			this.db.insertMedia({
				filename,
				mime: EXT_MIME[ext] || "application/octet-stream",
				size: buffer.length,
				data: buffer,
				synced: true,
				createdAt,
			});
		}
		// 其余站点资源直接从仓库读取，无需写入数据库
	}

	async resolveConflicts(strategy) {
		if (!["use_remote", "use_local"].includes(strategy)) {
			const error = new Error("不支持的冲突解决方式");
			error.status = 400;
			throw error;
		}
		const info = await this.getConflicts();
		if (!info.conflicts.length) {
			return {
				ok: true,
				strategy,
				resolved: [],
				pending: info.pending,
				message: "当前没有同步冲突",
			};
		}
		const resolvePaths = info.conflicts.map((item) => item.path);
		if (strategy === "use_local") {
			for (const conflict of info.conflicts) {
				if (conflict.remote) {
					this.db.setBaseline(conflict.path, conflict.remote);
				} else {
					this.db.deleteBaseline(conflict.path);
				}
			}
			return {
				ok: true,
				strategy,
				resolved: resolvePaths,
				pending: this.db.outboxRows().length,
			};
		}

		const remoteContents = new Map();
		for (const conflict of info.conflicts) {
			if (!conflict.remote) {
				remoteContents.set(conflict.path, null);
				continue;
			}
			const buffer = await this.repo.getFileBuffer(conflict.path);
			if (!buffer) {
				const error = new Error(`读取远端文件失败：${conflict.path}`);
				error.status = 502;
				throw error;
			}
			remoteContents.set(conflict.path, buffer);
		}

		const rowsByPath = new Map();
		for (const row of this.db.outboxRows()) {
			const list = rowsByPath.get(row.path) || [];
			list.push(row.id);
			rowsByPath.set(row.path, list);
		}
		for (const conflict of info.conflicts) {
			const buffer = remoteContents.get(conflict.path) ?? null;
			await this._applyRemoteState(conflict.path, buffer);
			if (buffer) {
				this.db.setBaseline(conflict.path, gitBlobSha(buffer));
			} else {
				this.db.deleteBaseline(conflict.path);
			}
			const ids = rowsByPath.get(conflict.path) || [];
			if (ids.length) this.db.deleteOutboxRows(ids);
		}
		return {
			ok: true,
			strategy,
			resolved: resolvePaths,
			pending: this.db.outboxRows().length,
			reloadRequired: true,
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
