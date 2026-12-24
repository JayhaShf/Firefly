import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
	deleteAsset,
	invalidateAssetCache,
	listAssets,
	readAssetBytes,
	replaceAsset,
	resolveAssetRef,
} from "./assets.js";
import {
	buildGithubAuthorizeUrl,
	createSession,
	exchangeGithubCode,
	fetchGithubUser,
	getSession,
	OAUTH_STATE_COOKIE,
	oauthConfigured,
	parseCookies,
	randomToken,
	SESSION_COOKIE,
	serializeCookie,
} from "./auth.js";
import { loadConfig } from "./config.js";
import { AdminDb } from "./db.js";
import { deleteMedia, getMediaFile, listMedia, uploadMedia } from "./media.js";
import {
	listPostSummaries,
	normalizePostInput,
	POSTS_DIR,
	rowToPost,
	serializePostFile,
} from "./posts.js";
import { buildArticlePreview } from "./preview.js";
import { createRepoClient } from "./repo.js";
import {
	collectUploadReferences,
	SETTING_KEYS,
	serializeSetting,
	settingFilePath,
	validateSetting,
} from "./settings.js";
import { SyncService, seedFromRepo } from "./sync.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");

class HttpError extends Error {
	constructor(status, message) {
		super(message);
		this.status = status;
	}
}

const config = loadConfig();
const db = new AdminDb(config.dataDir);
const repoClient = createRepoClient(config);
const templates = await seedFromRepo(db, repoClient);
const sync = new SyncService({ db, repoClient, config });

const UNDO_TTL_MS = 120_000;
const undoStore = new Map();

function pruneUndoStore() {
	const now = Date.now();
	for (const [token, entry] of undoStore) {
		if (entry.expiresAt <= now) undoStore.delete(token);
	}
}

function estimateUndoBytes(value, seen = new Set()) {
	if (typeof value === "string") return Buffer.byteLength(value);
	if (Buffer.isBuffer(value)) return value.length;
	if (ArrayBuffer.isView(value)) return value.byteLength;
	if (!value || typeof value !== "object" || seen.has(value)) return 0;
	seen.add(value);
	let total = 0;
	for (const item of Object.values(value)) {
		total += estimateUndoBytes(item, seen);
	}
	return total;
}

function storeUndo(entry) {
	pruneUndoStore();
	const bytes = estimateUndoBytes(entry);
	if (bytes > config.maxUndoBytes) return undefined;
	let total = 0;
	for (const item of undoStore.values()) total += item._bytes || 0;
	while (
		undoStore.size > 0 &&
		(undoStore.size >= config.maxUndoItems ||
			total + bytes > config.maxUndoBytes)
	) {
		const oldestKey = undoStore.keys().next().value;
		const oldest = undoStore.get(oldestKey);
		undoStore.delete(oldestKey);
		total -= oldest?._bytes || 0;
	}
	const token = randomToken(18);
	undoStore.set(token, {
		...entry,
		expiresAt: Date.now() + UNDO_TTL_MS,
		_bytes: bytes,
	});
	return token;
}

function takeUndo(token) {
	if (typeof token !== "string" || !token) return null;
	pruneUndoStore();
	const entry = undoStore.get(token) || null;
	if (entry) undoStore.delete(token);
	return entry;
}

function applyCommonHeaders(res) {
	res.setHeader("X-Content-Type-Options", "nosniff");
	res.setHeader("Referrer-Policy", "no-referrer");
	res.setHeader("X-Frame-Options", "DENY");
}

function sendJson(res, status, data, extraHeaders = {}) {
	const body = JSON.stringify(data);
	res.writeHead(status, {
		"Content-Type": "application/json; charset=utf-8",
		"Content-Length": Buffer.byteLength(body),
		"Cache-Control": "no-store",
		...extraHeaders,
	});
	res.end(body);
}

function sendHtml(res, status, html) {
	res.writeHead(status, {
		"Content-Type": "text/html; charset=utf-8",
		"Content-Length": Buffer.byteLength(html),
		"Cache-Control": "no-store",
		"Content-Security-Policy":
			"default-src 'self'; img-src 'self' data: blob: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'",
	});
	res.end(html);
}

function sendRedirect(res, location, setCookies = []) {
	const headers = { Location: location, "Cache-Control": "no-store" };
	if (setCookies.length) headers["Set-Cookie"] = setCookies;
	res.writeHead(302, headers);
	res.end();
}

function readBody(req, limit) {
	return new Promise((resolve, reject) => {
		let size = 0;
		const chunks = [];
		req.on("data", (chunk) => {
			size += chunk.length;
			if (size > limit) {
				reject(new HttpError(413, "请求体过大"));
				req.destroy();
				return;
			}
			chunks.push(chunk);
		});
		req.on("end", () => {
			if (!chunks.length) {
				resolve({});
				return;
			}
			try {
				const data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
				if (!data || typeof data !== "object" || Array.isArray(data)) {
					reject(new HttpError(400, "请求体应为 JSON 对象"));
					return;
				}
				resolve(data);
			} catch {
				reject(new HttpError(400, "JSON 格式错误"));
			}
		});
		req.on("error", (error) => reject(error));
	});
}

function sessionCookie(session) {
	return serializeCookie(SESSION_COOKIE, session.id, {
		maxAge: config.auth.sessionTtlDays * 24 * 60 * 60,
		secure: config.cookieSecure,
	});
}

function clearedSessionCookie() {
	return serializeCookie(SESSION_COOKIE, "", {
		maxAge: 0,
		secure: config.cookieSecure,
	});
}

function getSettingsForClient() {
	const raw = db.allSettings();
	const result = {};
	for (const key of SETTING_KEYS) {
		if (key === "footer") {
			result.footer = raw.footer ?? "";
		} else {
			try {
				result[key] = raw[key] ? JSON.parse(raw[key]) : null;
			} catch {
				result[key] = null;
			}
		}
	}
	return result;
}

function getAuthFlags() {
	return {
		oauthConfigured: oauthConfigured(config),
		devLoginEnabled: config.auth.devLogin,
		adminLogin: config.auth.adminLogin,
	};
}

async function handleStatic(res, pathname) {
	const fileMap = {
		"/": ["index.html", "text/html; charset=utf-8"],
		"/index.html": ["index.html", "text/html; charset=utf-8"],
		"/app.js": ["app.js", "text/javascript; charset=utf-8"],
		"/styles.css": ["styles.css", "text/css; charset=utf-8"],
		"/favicon.png": ["favicon.png", "image/png"],
		"/brand-logo-light.png": ["brand-logo-light.png", "image/png"],
		"/brand-logo-dark.png": ["brand-logo-dark.png", "image/png"],
	};
	const entry = fileMap[pathname];
	if (!entry) return false;
	const [filename, contentType] = entry;
	const body = await fs.readFile(path.join(PUBLIC_DIR, filename));
	if (contentType.startsWith("text/html")) {
		sendHtml(res, 200, body.toString("utf8"));
		return true;
	}
	res.writeHead(200, {
		"Content-Type": contentType,
		"Content-Length": body.length,
		"Cache-Control": "no-cache",
		"Content-Security-Policy": "default-src 'self'",
	});
	res.end(body);
	return true;
}

async function handleRequest(req, res) {
	applyCommonHeaders(res);
	const method = req.method || "GET";
	const url = new URL(
		req.url || "/",
		`http://${req.headers.host || "localhost"}`,
	);
	const pathname = url.pathname;

	if (pathname === "/healthz" && method === "GET") {
		sendJson(res, 200, { ok: true });
		return;
	}

	if (pathname === "/favicon.ico" && method === "GET") {
		res.writeHead(204);
		res.end();
		return;
	}

	// ── OAuth login ──────────────────────────────────────
	if (pathname === "/auth/github" && method === "GET") {
		if (!oauthConfigured(config)) {
			sendHtml(
				res,
				503,
				"<h1>GitHub OAuth 未配置</h1><p>请设置 GITHUB_CLIENT_ID 和 GITHUB_CLIENT_SECRET。</p>",
			);
			return;
		}
		const state = randomToken(24);
		const stateCookie = serializeCookie(OAUTH_STATE_COOKIE, state, {
			maxAge: 600,
			secure: config.cookieSecure,
		});
		sendRedirect(res, buildGithubAuthorizeUrl(config, state), [stateCookie]);
		return;
	}

	if (pathname === "/auth/github/callback" && method === "GET") {
		const cookies = parseCookies(req.headers.cookie || "");
		const state = url.searchParams.get("state");
		const code = url.searchParams.get("code");
		if (
			!state ||
			!cookies[OAUTH_STATE_COOKIE] ||
			state !== cookies[OAUTH_STATE_COOKIE]
		) {
			sendHtml(
				res,
				400,
				"<h1>OAuth state 校验失败</h1><p>请返回重新登录。</p>",
			);
			return;
		}
		if (!code) {
			sendHtml(res, 400, "<h1>缺少授权码</h1>");
			return;
		}
		let githubUser;
		try {
			const token = await exchangeGithubCode(config, code);
			githubUser = await fetchGithubUser(token, config.github.timeoutMs);
		} catch (error) {
			sendHtml(res, 502, `<h1>GitHub 登录失败</h1><p>${error.message}</p>`);
			return;
		}
		if (
			githubUser.login.toLowerCase() !== config.auth.adminLogin.toLowerCase()
		) {
			sendHtml(
				res,
				403,
				`<h1>无权登录</h1><p>账号 ${githubUser.login} 不是管理员。</p>`,
			);
			return;
		}
		const session = createSession(
			db,
			githubUser.login,
			config.auth.sessionTtlDays,
		);
		const clearState = serializeCookie(OAUTH_STATE_COOKIE, "", {
			maxAge: 0,
			secure: config.cookieSecure,
		});
		sendRedirect(res, "/", [sessionCookie(session), clearState]);
		return;
	}

	if (pathname === "/auth/dev" && method === "GET") {
		if (!config.auth.devLogin) {
			sendHtml(res, 404, "<h1>未启用</h1>");
			return;
		}
		const session = createSession(
			db,
			config.auth.adminLogin,
			config.auth.sessionTtlDays,
		);
		sendRedirect(res, "/", [sessionCookie(session)]);
		return;
	}

	if (pathname === "/auth/logout" && method === "POST") {
		const session = getSession(db, req);
		if (session) db.deleteSession(session.cookieId);
		sendJson(res, 200, { ok: true }, { "Set-Cookie": clearedSessionCookie() });
		return;
	}

	// ── Public auth status ───────────────────────────────
	if (pathname === "/api/me" && method === "GET") {
		const session = getSession(db, req);
		sendJson(res, 200, {
			authenticated: Boolean(session),
			login: session?.login ?? null,
			csrfToken: session?.csrf ?? null,
			...getAuthFlags(),
		});
		return;
	}

	// ── Protected API ────────────────────────────────────
	if (pathname.startsWith("/api/")) {
		const session = getSession(db, req);
		if (!session) {
			sendJson(res, 401, { error: "未登录" });
			return;
		}
		if (["POST", "PUT", "PATCH", "DELETE"].includes(method)) {
			if (req.headers["x-csrf-token"] !== session.csrf) {
				sendJson(res, 403, { error: "CSRF 校验失败，请刷新页面重试" });
				return;
			}
		}

		if (pathname === "/api/bootstrap" && method === "GET") {
			sendJson(res, 200, {
				user: { login: session.login },
				settings: getSettingsForClient(),
				posts: listPostSummaries(db),
				media: listMedia(db),
				sync: sync.status(),
				csrfToken: session.csrf,
				...getAuthFlags(),
			});
			return;
		}

		if (pathname === "/api/sync/pending" && method === "GET") {
			const items = db.outboxRows().map((row) => ({
				id: row.id,
				path: row.path,
				action: row.action,
				size: row.content ? row.content.length : null,
				message: row.message || "",
				createdAt: row.created_at,
			}));
			sendJson(res, 200, {
				items,
				pending: items.length,
				lastSync: sync.getLastSync(),
			});
			return;
		}

		if (pathname === "/api/sync/conflicts" && method === "GET") {
			try {
				const result = await sync.getConflicts();
				sendJson(res, 200, result);
			} catch (error) {
				sendJson(res, error.code === "ETIMEDOUT" ? 504 : 502, {
					error: error.message || "读取同步冲突失败",
					code: error.code || "SYNC_FAILED",
					timeout: error.code === "ETIMEDOUT",
				});
			}
			return;
		}

		if (pathname === "/api/sync/resolve" && method === "POST") {
			const body = await readBody(req, config.maxBodyBytes);
			const strategy = body.strategy;
			if (!["use_remote", "use_local"].includes(strategy)) {
				throw new HttpError(400, "不支持的冲突解决方式");
			}
			try {
				const result = await sync.resolveConflicts(strategy);
				if (result.reloadRequired) invalidateAssetCache();
				sendJson(res, 200, result);
			} catch (error) {
				sendJson(res, error.code === "ETIMEDOUT" ? 504 : error.status || 502, {
					error: error.message || "解决同步冲突失败",
					code: error.code || "SYNC_FAILED",
					timeout: error.code === "ETIMEDOUT",
					strategy,
				});
			}
			return;
		}

		if (pathname === "/api/sync" && method === "POST") {
			const result = await sync.attemptFlush();
			if (result.ok) invalidateAssetCache();
			const status = result.ok
				? 200
				: result.conflict
					? 409
					: result.timeout
						? 504
						: 502;
			sendJson(res, status, result);
			return;
		}

		if (pathname.startsWith("/api/settings/") && method === "PUT") {
			const key = decodeURIComponent(pathname.slice("/api/settings/".length));
			if (!SETTING_KEYS.includes(key)) {
				sendJson(res, 404, { error: `未知配置项: ${key}` });
				return;
			}
			const body = await readBody(req, config.maxBodyBytes);
			if (!("value" in body)) throw new HttpError(400, "缺少 value 字段");
			let validated;
			try {
				validated = validateSetting(
					key,
					body.value,
					key === "footer" ? null : templates[key],
				);
			} catch (error) {
				throw new HttpError(400, error.message);
			}
			for (const ref of collectUploadReferences(validated)) {
				const relative = ref.replace(/^\/+/, "");
				if (!relative || relative.split("/").includes("..")) {
					throw new HttpError(400, `无效的资源路径: ${ref}`);
				}
				const repoPath = `public/${relative}`;
				const mediaName = relative.startsWith("uploads/")
					? relative.slice("uploads/".length)
					: "";
				const pendingUpload =
					db
						.outboxRows()
						.some((row) => row.path === repoPath && row.action !== "delete") ||
					(mediaName && Boolean(db.getMedia(mediaName)));
				if (pendingUpload) continue;
				if (!(await repoClient.getFileBuffer(repoPath))) {
					throw new HttpError(400, `引用的上传文件不存在: ${ref}`);
				}
			}
			const serialized = serializeSetting(key, validated);
			db.setSetting(key, serialized);
			db.enqueuePut(settingFilePath(key), serialized, `chore: 更新${key}配置`);
			sendJson(res, 200, {
				ok: true,
				key,
				value: validated,
				sync: sync.queuedStatus(),
			});
			return;
		}

		if (pathname === "/api/posts" && method === "GET") {
			sendJson(res, 200, { posts: listPostSummaries(db) });
			return;
		}

		if (pathname === "/api/post" && method === "GET") {
			const filePath = url.searchParams.get("path") || "";
			const row = db.getPost(filePath);
			if (!row) throw new HttpError(404, "文章不存在");
			sendJson(res, 200, { post: rowToPost(row) });
			return;
		}

		if (pathname === "/api/preview/article" && method === "POST") {
			const body = await readBody(req, config.maxBodyBytes);
			const preview = buildArticlePreview(body.content);
			sendJson(res, 200, { ok: true, ...preview });
			return;
		}

		if (pathname === "/api/posts" && method === "POST") {
			const body = await readBody(req, config.maxBodyBytes);
			let post;
			try {
				post = normalizePostInput(body, { isCreate: true });
			} catch (error) {
				throw new HttpError(400, error.message);
			}
			if (db.getPost(post.path)) {
				throw new HttpError(409, `文章文件已存在: ${post.path}`);
			}
			db.insertPost(post);
			const markdown = serializePostFile(post);
			db.enqueuePut(
				`${POSTS_DIR}/${post.path}`,
				markdown,
				`feat: 新建文章《${post.title}》`,
			);
			sendJson(res, 201, {
				post: rowToPost(db.getPost(post.path)),
				sync: sync.queuedStatus(),
			});
			return;
		}

		if (pathname === "/api/post" && method === "PUT") {
			const filePath = url.searchParams.get("path") || "";
			const row = db.getPost(filePath);
			if (!row) throw new HttpError(404, "文章不存在");
			const existing = rowToPost(row);
			const body = await readBody(req, config.maxBodyBytes);
			let post;
			try {
				post = normalizePostInput(body, { existing });
			} catch (error) {
				throw new HttpError(400, error.message);
			}
			db.updatePost(filePath, post);
			const markdown = serializePostFile(post);
			db.enqueuePut(
				`${POSTS_DIR}/${filePath}`,
				markdown,
				`docs: 更新文章《${post.title}》`,
			);
			sendJson(res, 200, {
				post: rowToPost(db.getPost(filePath)),
				sync: sync.queuedStatus(),
			});
			return;
		}

		if (pathname === "/api/post" && method === "DELETE") {
			const filePath = url.searchParams.get("path") || "";
			const row = db.getPost(filePath);
			if (!row) throw new HttpError(404, "文章不存在");
			const snapshot = { ...row };
			db.deletePost(filePath);
			db.enqueueDelete(
				`${POSTS_DIR}/${filePath}`,
				`docs: 删除文章《${row.title}》`,
			);
			const undoToken = storeUndo({ kind: "post", row: snapshot });
			sendJson(res, 200, {
				ok: true,
				path: filePath,
				undoToken,
				sync: sync.queuedStatus(),
			});
			return;
		}

		if (pathname === "/api/assets" && method === "GET") {
			const assets = await listAssets(repoClient, { db });
			sendJson(res, 200, { assets });
			return;
		}

		if (pathname === "/api/asset" && method === "GET") {
			const assets = await listAssets(repoClient, { db });
			let asset = null;
			const pathParam = url.searchParams.get("path");
			const refParam = url.searchParams.get("ref");
			if (pathParam) {
				asset = assets.find((item) => item.path === pathParam) || null;
			} else if (refParam) {
				const resolved = resolveAssetRef(refParam, assets);
				if (resolved) {
					asset = assets.find((item) => item.path === resolved) || null;
				}
			}
			if (!asset) throw new HttpError(404, "资源不存在");
			const buffer = await readAssetBytes({
				repoClient,
				dataDir: config.dataDir,
				asset,
				db,
				maxCacheBytes: config.maxAssetCacheBytes,
			});
			if (!buffer) throw new HttpError(404, "资源不存在");
			const etag = `"${asset.revision || asset.sha || buffer.length}"`;
			if (req.headers["if-none-match"] === etag) {
				res.writeHead(304, {
					ETag: etag,
					"Cache-Control": "private, max-age=3600",
				});
				res.end();
				return;
			}
			res.writeHead(200, {
				"Content-Type": asset.mime,
				"Content-Length": buffer.length,
				"Cache-Control": "private, max-age=86400",
				ETag: etag,
				"Content-Security-Policy":
					"default-src 'none'; style-src 'unsafe-inline'",
				"Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(asset.name)}`,
			});
			res.end(buffer);
			return;
		}

		if (pathname === "/api/assets/replace" && method === "POST") {
			const repoPath = url.searchParams.get("path") || "";
			const body = await readBody(req, config.maxBodyBytes);
			const result = await replaceAsset({
				db,
				repoClient,
				sync,
				config,
				repoPath,
				filename: body.filename,
				data: body.data,
			});
			sendJson(res, 200, result);
			return;
		}

		if (pathname === "/api/assets" && method === "DELETE") {
			const repoPath = url.searchParams.get("path") || "";
			const beforeAssets = await listAssets(repoClient, { db });
			const beforeAsset =
				beforeAssets.find((item) => item.path === repoPath) || null;
			const beforeBuffer = beforeAsset
				? await readAssetBytes({
						repoClient,
						dataDir: config.dataDir,
						asset: beforeAsset,
						db,
						maxCacheBytes: config.maxAssetCacheBytes,
					})
				: null;
			const result = await deleteAsset({
				db,
				sync,
				repoClient,
				repoPath,
			});
			const undoToken = storeUndo({
				kind: "asset",
				path: repoPath,
				buffer: beforeBuffer,
				mime: beforeAsset?.mime || "application/octet-stream",
				name: beforeAsset?.name || path.posix.basename(repoPath),
			});
			sendJson(res, 200, { ...result, undoToken });
			return;
		}

		if (pathname === "/api/undo" && method === "POST") {
			const body = await readBody(req, config.maxBodyBytes);
			const entry = takeUndo(body.token);
			if (!entry) {
				throw new HttpError(410, "撤回已过期或无效，请重新操作");
			}
			if (entry.kind === "post") {
				if (db.getPost(entry.row.path)) {
					throw new HttpError(409, "同路径文章已存在，无法撤回");
				}
				const post = rowToPost(entry.row);
				db.insertPost(post);
				const restored = rowToPost(db.getPost(post.path));
				db.enqueuePut(
					`${POSTS_DIR}/${restored.path}`,
					serializePostFile(restored),
					`docs: 恢复文章《${restored.title}》`,
				);
				sendJson(res, 200, {
					ok: true,
					kind: "post",
					post: restored,
					sync: sync.queuedStatus(),
				});
				return;
			}
			if (entry.kind === "media") {
				const row = entry.row;
				const data = Buffer.from(row.data);
				if (!db.getMedia(row.filename)) {
					db.insertMedia({
						filename: row.filename,
						mime: row.mime,
						size: row.size,
						data,
						synced: false,
						createdAt: row.createdAt,
					});
				}
				db.enqueuePut(
					`public/uploads/${row.filename}`,
					data,
					`chore: 恢复媒体文件 ${row.filename}`,
				);
				const media =
					listMedia(db).find((item) => item.filename === row.filename) || null;
				sendJson(res, 200, {
					ok: true,
					kind: "media",
					media,
					sync: sync.queuedStatus(),
				});
				return;
			}
			if (entry.kind === "asset") {
				if (!entry.buffer) {
					throw new HttpError(410, "原始资源内容已不可用，无法撤回");
				}
				db.enqueuePut(
					entry.path,
					entry.buffer,
					`chore: 恢复站点资源 ${entry.path}`,
				);
				invalidateAssetCache();
				const assets = await listAssets(repoClient, { db });
				const asset = assets.find((item) => item.path === entry.path) || null;
				sendJson(res, 200, {
					ok: true,
					kind: "asset",
					path: entry.path,
					asset,
					sync: sync.queuedStatus(),
				});
				return;
			}
			throw new HttpError(400, "未知的撤回类型");
		}

		if (pathname === "/api/media" && method === "GET") {
			sendJson(res, 200, { media: listMedia(db) });
			return;
		}

		if (pathname === "/api/media/file" && method === "GET") {
			const filename = url.searchParams.get("name") || "";
			const file = getMediaFile(db, filename);
			if (!file) throw new HttpError(404, "文件不存在");
			res.writeHead(200, {
				"Content-Type": file.mime,
				"Content-Length": file.data.length,
				"Cache-Control": "private, max-age=3600",
				"Content-Security-Policy":
					"default-src 'none'; style-src 'unsafe-inline'",
				"Content-Disposition": `inline; filename*=UTF-8''${encodeURIComponent(file.filename)}`,
			});
			res.end(file.data);
			return;
		}

		if (pathname === "/api/media" && method === "POST") {
			const body = await readBody(req, config.maxBodyBytes);
			let result;
			try {
				result = await uploadMedia({ db, sync, config, input: body });
			} catch (error) {
				if (error.status) throw error;
				throw new HttpError(400, error.message);
			}
			sendJson(res, 201, result);
			return;
		}

		if (pathname === "/api/media" && method === "DELETE") {
			const filename = url.searchParams.get("filename") || "";
			const row = db.getMedia(filename);
			const snapshot = row
				? {
						filename: row.filename,
						mime: row.mime,
						size: row.size,
						data: Buffer.from(row.data),
						createdAt: row.created_at,
					}
				: null;
			let result;
			try {
				result = await deleteMedia({ db, sync, filename });
			} catch (error) {
				if (error.status) throw error;
				throw new HttpError(400, error.message);
			}
			const undoToken = snapshot
				? storeUndo({ kind: "media", row: snapshot })
				: undefined;
			sendJson(res, 200, { ...result, undoToken });
			return;
		}

		throw new HttpError(404, "API 不存在");
	}

	if (method === "GET" && (await handleStatic(res, pathname))) {
		return;
	}
	throw new HttpError(404, "页面不存在");
}

const server = http.createServer(async (req, res) => {
	try {
		await handleRequest(req, res);
	} catch (error) {
		const status = error.status || 500;
		if (status >= 500) console.error("[request]", req.method, req.url, error);
		if (!res.headersSent) {
			if (error instanceof HttpError || status < 500) {
				sendJson(res, status, {
					error:
						error.message || (status < 500 ? "请求错误" : "服务器内部错误"),
				});
			} else {
				sendJson(res, status, {
					error:
						req.url?.startsWith("/api/") || req.url?.startsWith("/auth/")
							? "服务器内部错误"
							: "Not Found",
				});
			}
		} else {
			res.end();
		}
	}
});

server.listen(config.port, config.host, () => {
	console.log(
		`[firefly-admin] listening on http://${config.host}:${config.port} ` +
			`(repo mode: ${config.repoMode}, public: ${config.publicBaseUrl})`,
	);
	if (config.auth.devLogin) {
		console.warn(
			"[firefly-admin] DEV_LOGIN=1 已启用，仅限本地开发，请勿用于生产环境",
		);
	}
});
