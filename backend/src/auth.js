import crypto from "node:crypto";

export const SESSION_COOKIE = "firefly_admin_session";
export const OAUTH_STATE_COOKIE = "firefly_oauth_state";

export function randomToken(bytes = 32) {
	return crypto.randomBytes(bytes).toString("base64url");
}

export function parseCookies(header) {
	const cookies = {};
	if (!header) return cookies;
	for (const part of header.split(";")) {
		const index = part.indexOf("=");
		if (index === -1) continue;
		const key = part.slice(0, index).trim();
		const value = part.slice(index + 1).trim();
		if (!key) continue;
		try {
			cookies[key] = decodeURIComponent(value);
		} catch {
			cookies[key] = value;
		}
	}
	return cookies;
}

export function serializeCookie(name, value, options = {}) {
	const parts = [`${name}=${encodeURIComponent(value)}`];
	parts.push(`Path=${options.path || "/"}`);
	parts.push("HttpOnly");
	parts.push(`SameSite=${options.sameSite || "Lax"}`);
	if (options.maxAge !== undefined) {
		parts.push(`Max-Age=${Math.floor(options.maxAge)}`);
	}
	if (options.secure) parts.push("Secure");
	return parts.join("; ");
}

export function createSession(db, login, ttlDays) {
	const id = randomToken();
	const csrf = randomToken(24);
	const expiresAt = new Date(
		Date.now() + ttlDays * 24 * 60 * 60 * 1000,
	).toISOString();
	db.createSession(id, login, csrf, expiresAt);
	return { id, csrf, login, expiresAt };
}

export function getSession(db, request) {
	const cookies = parseCookies(request.headers.cookie || "");
	const id = cookies[SESSION_COOKIE];
	if (!id) return null;
	const session = db.getSession(id);
	if (!session) return null;
	return { ...session, cookieId: id };
}

export function oauthConfigured(config) {
	return Boolean(config.auth.clientId && config.auth.clientSecret);
}

export function buildGithubAuthorizeUrl(config, state) {
	const redirectUri = `${config.publicBaseUrl}/auth/github/callback`;
	const params = new URLSearchParams({
		client_id: config.auth.clientId,
		redirect_uri: redirectUri,
		scope: "read:user",
		state,
		allow_signup: "false",
	});
	return `https://github.com/login/oauth/authorize?${params.toString()}`;
}

async function fetchWithTimeout(url, options, timeoutMs, label) {
	const timeout = Math.max(100, Number(timeoutMs) || 15000);
	try {
		return await fetch(url, {
			...options,
			signal: AbortSignal.timeout(timeout),
		});
	} catch (error) {
		if (error?.name === "TimeoutError" || error?.name === "AbortError") {
			const timeoutError = new Error(
				`${label}请求超时（${timeout}ms），请检查网络后重试`,
			);
			timeoutError.code = "ETIMEDOUT";
			timeoutError.status = 504;
			throw timeoutError;
		}
		throw error;
	}
}

export async function exchangeGithubCode(config, code) {
	const response = await fetchWithTimeout(
		"https://github.com/login/oauth/access_token",
		{
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json",
				"User-Agent": "firefly-admin-backend",
			},
			body: JSON.stringify({
				client_id: config.auth.clientId,
				client_secret: config.auth.clientSecret,
				code,
				redirect_uri: `${config.publicBaseUrl}/auth/github/callback`,
			}),
		},
		config.github?.timeoutMs,
		"GitHub OAuth 令牌",
	);
	const data = await response.json().catch(() => null);
	if (!response.ok || !data?.access_token) {
		throw new Error(
			`GitHub OAuth 失败: ${data?.error_description || data?.error || response.statusText}`,
		);
	}
	return data.access_token;
}

export async function fetchGithubUser(accessToken, timeoutMs = 15000) {
	const response = await fetchWithTimeout(
		"https://api.github.com/user",
		{
			headers: {
				Accept: "application/vnd.github+json",
				Authorization: `Bearer ${accessToken}`,
				"User-Agent": "firefly-admin-backend",
			},
		},
		timeoutMs,
		"GitHub 用户信息",
	);
	const data = await response.json().catch(() => null);
	if (!response.ok || !data?.login) {
		throw new Error(`获取 GitHub 用户信息失败: ${response.status}`);
	}
	return { login: data.login, id: data.id };
}
