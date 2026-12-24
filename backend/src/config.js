import path from "node:path";

function trimTrailingSlash(value) {
	return value.replace(/\/+$/, "");
}

function clampMs(raw, fallback) {
	const value = Number(raw);
	if (!Number.isFinite(value)) return fallback;
	return Math.min(120000, Math.max(100, Math.floor(value)));
}

export function loadConfig(env = process.env) {
	const port = Number(env.PORT || 8787);
	const publicBaseUrl = trimTrailingSlash(
		env.PUBLIC_BASE_URL || `http://localhost:${port}`,
	);
	const repoMode = (env.REPO_MODE || "github").toLowerCase();
	if (!["github", "local"].includes(repoMode)) {
		throw new Error("REPO_MODE must be 'github' or 'local'");
	}

	const config = {
		port,
		host: env.HOST || "0.0.0.0",
		dataDir: path.resolve(env.DATA_DIR || "./data"),
		publicBaseUrl,
		cookieSecure: publicBaseUrl.startsWith("https://"),
		repoMode,
		localRepoPath: env.LOCAL_REPO_PATH ? path.resolve(env.LOCAL_REPO_PATH) : "",
		github: {
			repo: env.GITHUB_REPO || "JayhaShf/Firefly",
			branch: env.GITHUB_BRANCH || "master",
			token: env.GITHUB_TOKEN || "",
			apiBase: trimTrailingSlash(
				env.GITHUB_API_BASE_URL || "https://api.github.com",
			),
			timeoutMs: clampMs(env.GITHUB_TIMEOUT_MS, 15000),
		},
		auth: {
			clientId: env.GITHUB_CLIENT_ID || "",
			clientSecret: env.GITHUB_CLIENT_SECRET || "",
			adminLogin: env.ADMIN_GITHUB_LOGIN || "JayhaShf",
			sessionTtlDays: Number(env.SESSION_TTL_DAYS || 30),
			devLogin: env.DEV_LOGIN === "1",
		},
		maxUploadBytes: Math.max(1, Number(env.MAX_UPLOAD_MB || 15)) * 1024 * 1024,
		maxBodyBytes: Math.max(1, Number(env.MAX_BODY_MB || 25)) * 1024 * 1024,
		maxMediaBytes: Math.max(1, Number(env.MAX_MEDIA_MB || 512)) * 1024 * 1024,
		maxAssetCacheBytes:
			Math.max(1, Number(env.MAX_ASSET_CACHE_MB || 128)) * 1024 * 1024,
		maxUndoBytes: Math.max(1, Number(env.MAX_UNDO_MB || 64)) * 1024 * 1024,
		maxUndoItems: Math.max(1, Number(env.MAX_UNDO_ITEMS || 50)),
	};

	if (repoMode === "local") {
		if (!config.localRepoPath) {
			throw new Error("LOCAL_REPO_PATH is required when REPO_MODE=local");
		}
	} else {
		if (!config.github.token) {
			throw new Error("GITHUB_TOKEN is required when REPO_MODE=github");
		}
		if (!config.github.repo.includes("/")) {
			throw new Error("GITHUB_REPO must look like owner/repo");
		}
	}

	return config;
}
