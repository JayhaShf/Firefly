import fs from "node:fs/promises";
import path from "node:path";
import { EXT_MIME } from "./media.js";
import { JSON_SETTING_FILES } from "./settings.js";

const ASSET_CACHE_TTL_MS = 15_000;

let assetCache = null;
let assetCacheAt = 0;
let assetCacheRepo = null;

export function invalidateAssetCache() {
	assetCache = null;
	assetCacheAt = 0;
	assetCacheRepo = null;
}

function assetReference(repoPath) {
	if (repoPath.startsWith("src/assets/")) return repoPath.slice("src/".length);
	if (repoPath.startsWith("public/"))
		return `/${repoPath.slice("public/".length)}`;
	if (repoPath.startsWith("src/content/posts/")) {
		return `./${repoPath.slice("src/content/posts/".length)}`;
	}
	if (repoPath.startsWith("src/content/")) {
		return repoPath.slice("src/content/".length);
	}
	return repoPath;
}

function assetCategory(repoPath) {
	if (repoPath.startsWith("src/assets/")) return "src/assets";
	if (repoPath.startsWith("src/content/")) return "src/content";
	return "public";
}

function assetKind(mime) {
	if (mime.startsWith("image/")) return "image";
	if (mime.startsWith("audio/")) return "audio";
	if (mime.startsWith("video/")) return "video";
	return "file";
}

function toAssetMetadata(entry) {
	const ext = path.posix.extname(entry.path).toLowerCase();
	const mime = EXT_MIME[ext] || "application/octet-stream";
	const revision = entry.revision || entry.sha || "";
	const previewQuery = new URLSearchParams({ path: entry.path });
	if (revision) previewQuery.set("v", revision);
	return {
		path: entry.path,
		name: path.posix.basename(entry.path),
		size: entry.size ?? null,
		sha: entry.sha ?? null,
		revision,
		mime,
		kind: assetKind(mime),
		category: assetCategory(entry.path),
		ref: assetReference(entry.path),
		previewUrl: `/api/asset?${previewQuery.toString()}`,
	};
}

export function resolveAssetRef(ref, assets) {
	if (typeof ref !== "string") return null;
	const clean = ref.trim().split(/[?#]/)[0].replace(/\\/g, "/");
	if (!clean) return null;
	if (/^[a-z][a-z0-9+.-]*:/i.test(clean)) return null;
	if (clean.startsWith("/uploads/")) return null;
	const byPath = new Set(assets.map((asset) => asset.path));
	if (clean.startsWith("/")) {
		const candidate = `public${clean}`;
		return byPath.has(candidate) ? candidate : null;
	}
	if (clean.startsWith("assets/")) {
		const sourceCandidate = `src/${clean}`;
		if (byPath.has(sourceCandidate)) return sourceCandidate;
		const publicCandidate = `public/${clean}`;
		if (byPath.has(publicCandidate)) return publicCandidate;
	}
	if (clean.startsWith("./") || clean.startsWith("../")) {
		const suffix = clean.replace(/^(?:\.\.?\/)+/, "");
		if (!suffix) return null;
		const matches = assets.filter((asset) => asset.path.endsWith(`/${suffix}`));
		if (!matches.length) return null;
		const preferred =
			matches.find((asset) => asset.path.startsWith("src/content/posts/")) ||
			matches[0];
		return preferred.path;
	}
	if (byPath.has(clean)) return clean;
	const publicCandidate = `public/${clean}`;
	return byPath.has(publicCandidate) ? publicCandidate : null;
}

export async function listAssets(repoClient, { force = false } = {}) {
	if (
		!force &&
		assetCache &&
		assetCacheRepo === repoClient &&
		Date.now() - assetCacheAt < ASSET_CACHE_TTL_MS
	) {
		return assetCache;
	}
	const entries = await repoClient.listBlobEntries();
	const assets = entries
		.filter((entry) => entry && typeof entry.path === "string")
		.map(toAssetMetadata)
		.sort((a, b) => a.path.localeCompare(b.path));
	assetCache = assets;
	assetCacheAt = Date.now();
	assetCacheRepo = repoClient;
	return assets;
}

export async function readAssetBytes({ repoClient, dataDir, asset }) {
	if (repoClient.mode === "local") {
		return repoClient.getFileBuffer(asset.path);
	}
	const cacheKey = asset.sha || "";
	const canCache = /^[0-9a-f]{40}$/i.test(cacheKey);
	const cacheFile = canCache
		? path.join(dataDir, "asset-cache", cacheKey)
		: null;
	if (cacheFile) {
		try {
			return await fs.readFile(cacheFile);
		} catch (error) {
			if (error.code !== "ENOENT") throw error;
		}
	}
	const buffer = await repoClient.getFileBuffer(asset.path);
	if (!buffer) return null;
	if (cacheFile) {
		try {
			await fs.mkdir(path.dirname(cacheFile), { recursive: true });
			const tempFile = `${cacheFile}.${process.pid}.${Date.now()}.tmp`;
			await fs.writeFile(tempFile, buffer);
			await fs.rename(tempFile, cacheFile);
		} catch (error) {
			console.warn("[assets] cache write failed:", error.message);
		}
	}
	return buffer;
}

function setErrorStatus(message, status) {
	const error = new Error(message);
	error.status = status;
	return error;
}

export function findAssetReferences(db, repoPath) {
	const ref = assetReference(repoPath);
	const configNeedles = new Set([repoPath, ref]);
	if (repoPath.startsWith("src/assets/")) {
		const rel = repoPath.slice("src/".length);
		configNeedles.add(rel);
		configNeedles.add(`/${rel}`);
	}
	if (repoPath.startsWith("public/")) {
		const rel = repoPath.slice("public/".length);
		configNeedles.add(`/${rel}`);
		configNeedles.add(rel);
	}
	const postNeedles = new Set(configNeedles);
	if (repoPath.startsWith("src/content/")) {
		const base = path.posix.basename(repoPath);
		postNeedles.add(base);
		postNeedles.add(repoPath.slice("src/content/".length));
		postNeedles.add(`./${repoPath.slice("src/content/".length)}`);
	}
	const matchesNeedle = (text, needles) =>
		[...needles].some((needle) => needle.length >= 4 && text.includes(needle));

	const references = [];
	const configKeys = [...Object.keys(JSON_SETTING_FILES), "footer"];
	for (const key of configKeys) {
		const raw = db.getSetting(key);
		if (raw && matchesNeedle(raw, configNeedles)) {
			references.push(`配置:${key}`);
		}
	}
	for (const row of db.listPostTexts()) {
		const text = [
			row.title || "",
			row.image || "",
			row.content || "",
			row.extra_json || "",
		].join("\n");
		if (matchesNeedle(text, postNeedles)) {
			references.push(`文章:${row.title || row.path}`);
		}
	}
	return [...new Set(references)];
}

export async function replaceAsset({
	repoClient,
	sync,
	config,
	repoPath,
	filename,
	data,
}) {
	const assets = await listAssets(repoClient, { force: true });
	const existing = assets.find((asset) => asset.path === repoPath);
	if (!existing) throw setErrorStatus("资源不存在", 404);
	const targetExt = path.posix.extname(repoPath).toLowerCase();
	const mime = EXT_MIME[targetExt];
	if (!mime) throw setErrorStatus("不支持替换该类型的资源", 400);
	if (
		typeof filename === "string" &&
		filename.trim() &&
		path.extname(filename).toLowerCase() !== targetExt
	) {
		throw setErrorStatus(`替换文件扩展名必须保持为 ${targetExt}`, 400);
	}
	if (typeof data !== "string" || !data) {
		throw setErrorStatus("缺少文件内容", 400);
	}
	const base64 = data.includes(",") ? data.slice(data.indexOf(",") + 1) : data;
	const buffer = Buffer.from(base64, "base64");
	if (!buffer.length) throw setErrorStatus("文件内容为空", 400);
	if (buffer.length > config.maxUploadBytes) {
		throw setErrorStatus(
			`文件过大，最大允许 ${Math.round(config.maxUploadBytes / 1024 / 1024)} MB`,
			400,
		);
	}
	const syncResult = await sync.publishPut(
		repoPath,
		buffer,
		`chore: 替换站点资源 ${repoPath}`,
	);
	invalidateAssetCache();
	let asset = null;
	try {
		const fresh = await listAssets(repoClient, { force: true });
		asset = fresh.find((item) => item.path === repoPath) || null;
	} catch {
		asset = null;
	}
	if (!asset) {
		asset = {
			...existing,
			size: buffer.length,
			mime,
			kind: assetKind(mime),
		};
	}
	return { ok: true, path: repoPath, asset, sync: syncResult };
}

export async function deleteAsset({ db, sync, repoClient, repoPath }) {
	const assets = await listAssets(repoClient, { force: true });
	const existing = assets.find((asset) => asset.path === repoPath);
	if (!existing) throw setErrorStatus("资源不存在", 404);
	const references = findAssetReferences(db, repoPath);
	if (references.length) {
		throw setErrorStatus(
			`该资源仍被引用，不能删除：${references.slice(0, 5).join("、")}${references.length > 5 ? " 等" : ""}`,
			409,
		);
	}
	const syncResult = await sync.publishDelete(
		repoPath,
		`chore: 删除站点资源 ${repoPath}`,
	);
	invalidateAssetCache();
	return { ok: true, path: repoPath, sync: syncResult };
}
