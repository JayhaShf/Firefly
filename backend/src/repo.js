import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const DEFAULT_TIMEOUT_MS = 15000;

export function gitBlobSha(content) {
	const buffer = Buffer.isBuffer(content)
		? content
		: Buffer.from(content, "utf8");
	return crypto
		.createHash("sha1")
		.update(`blob ${buffer.length}\0`)
		.update(buffer)
		.digest("hex");
}

function timeoutError(timeoutMs, method, endpoint) {
	const error = new Error(
		`GitHub API 请求超时（${timeoutMs}ms）: ${method} ${endpoint}`,
	);
	error.code = "ETIMEDOUT";
	error.status = 504;
	return error;
}

const POSTS_PREFIX = "src/content/posts/";
const POST_FILE_RE = /\.(md|mdx)$/i;
const ASSET_ROOTS = ["src/assets/", "src/content/", "public/"];
const ASSET_EXT_RE =
	/\.(png|jpe?g|webp|avif|gif|svg|ico|bmp|mp3|wav|ogg|m4a|flac|aac|mp4|webm|mov)$/i;

export function isAssetFilePath(filePath) {
	if (!ASSET_EXT_RE.test(filePath)) return false;
	if (
		filePath.startsWith("public/pio/models/") ||
		filePath.startsWith("public/uploads/")
	) {
		return false;
	}
	return ASSET_ROOTS.some((root) => filePath.startsWith(root));
}

function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

function encodePath(filePath) {
	return filePath.split("/").map(encodeURIComponent).join("/");
}

export class GitHubRepoClient {
	constructor({
		repo,
		branch,
		token,
		apiBase = "https://api.github.com",
		timeoutMs = DEFAULT_TIMEOUT_MS,
	}) {
		this.repo = repo;
		this.branch = branch;
		this.token = token;
		this.apiBase = apiBase;
		const parsedTimeout = Number(timeoutMs);
		this.timeoutMs = Number.isFinite(parsedTimeout)
			? Math.min(120000, Math.max(50, parsedTimeout))
			: DEFAULT_TIMEOUT_MS;
	}

	mode = "github";

	branchPath() {
		return this.branch.split("/").map(encodeURIComponent).join("/");
	}

	async fetchWithTimeout(url, options, method, endpoint) {
		try {
			return await fetch(url, {
				...options,
				signal: AbortSignal.timeout(this.timeoutMs),
			});
		} catch (error) {
			if (error?.name === "TimeoutError" || error?.name === "AbortError") {
				throw timeoutError(this.timeoutMs, method, endpoint);
			}
			throw error;
		}
	}

	async request(method, endpoint, body) {
		const response = await this.fetchWithTimeout(
			`${this.apiBase}${endpoint}`,
			{
				method,
				headers: {
					Accept: "application/vnd.github+json",
					Authorization: `Bearer ${this.token}`,
					"X-GitHub-Api-Version": "2022-11-28",
					"User-Agent": "firefly-admin-backend",
					...(body ? { "Content-Type": "application/json" } : {}),
				},
				body: body ? JSON.stringify(body) : undefined,
			},
			method,
			endpoint,
		);
		const text = await response.text();
		let data = null;
		if (text) {
			try {
				data = JSON.parse(text);
			} catch {
				data = null;
			}
		}
		if (!response.ok) {
			const message = data?.message || text || response.statusText;
			const error = new Error(`GitHub API ${response.status}: ${message}`);
			error.status = response.status;
			throw error;
		}
		return data;
	}

	async getFileText(filePath) {
		try {
			const data = await this.request(
				"GET",
				`/repos/${this.repo}/contents/${encodePath(filePath)}?ref=${encodeURIComponent(this.branch)}`,
			);
			if (Array.isArray(data) || typeof data.content !== "string") {
				throw new Error(`Unexpected contents response for ${filePath}`);
			}
			return Buffer.from(data.content, "base64").toString("utf8");
		} catch (error) {
			if (error.status === 404) return null;
			throw error;
		}
	}

	async getFileBuffer(filePath) {
		try {
			return await this.requestRaw(
				`/repos/${this.repo}/contents/${encodePath(filePath)}?ref=${encodeURIComponent(this.branch)}`,
			);
		} catch (error) {
			if (error.status === 404) return null;
			throw error;
		}
	}

	async requestRaw(endpoint) {
		const response = await this.fetchWithTimeout(
			`${this.apiBase}${endpoint}`,
			{
				method: "GET",
				headers: {
					Accept: "application/vnd.github.raw",
					Authorization: `Bearer ${this.token}`,
					"X-GitHub-Api-Version": "2022-11-28",
					"User-Agent": "firefly-admin-backend",
				},
			},
			"GET",
			endpoint,
		);
		if (!response.ok) {
			const text = await response.text().catch(() => "");
			const error = new Error(
				`GitHub API ${response.status}: ${text || response.statusText}`,
			);
			error.status = response.status;
			throw error;
		}
		return Buffer.from(await response.arrayBuffer());
	}

	async getFileRevisions(paths) {
		const wanted = new Set(
			(paths || []).filter((item) => typeof item === "string"),
		);
		const result = {};
		if (!wanted.size) return result;
		const { treeSha } = await this.getBranchHead();
		const tree = await this.request(
			"GET",
			`/repos/${this.repo}/git/trees/${treeSha}?recursive=1`,
		);
		for (const entry of tree.tree || []) {
			if (entry.type === "blob" && wanted.has(entry.path)) {
				result[entry.path] = entry.sha;
			}
		}
		return result;
	}

	async listBlobEntries() {
		const { treeSha } = await this.getBranchHead();
		const tree = await this.request(
			"GET",
			`/repos/${this.repo}/git/trees/${treeSha}?recursive=1`,
		);
		return (tree.tree || [])
			.filter((entry) => entry.type === "blob" && isAssetFilePath(entry.path))
			.map((entry) => ({
				path: entry.path,
				sha: entry.sha || null,
				size: entry.size ?? null,
				revision: entry.sha || null,
			}));
	}

	async getBlobText(sha) {
		const data = await this.request(
			"GET",
			`/repos/${this.repo}/git/blobs/${encodeURIComponent(sha)}`,
		);
		return Buffer.from(data.content || "", data.encoding || "base64").toString(
			"utf8",
		);
	}

	async getBranchHead() {
		const ref = await this.request(
			"GET",
			`/repos/${this.repo}/git/ref/heads/${this.branchPath()}`,
		);
		const commitSha = ref.object.sha;
		const commit = await this.request(
			"GET",
			`/repos/${this.repo}/git/commits/${commitSha}`,
		);
		return { commitSha, treeSha: commit.tree.sha };
	}

	async listPostFiles() {
		const { treeSha } = await this.getBranchHead();
		const tree = await this.request(
			"GET",
			`/repos/${this.repo}/git/trees/${treeSha}?recursive=1`,
		);
		const entries = (tree.tree || []).filter(
			(entry) =>
				entry.type === "blob" &&
				entry.path.startsWith(POSTS_PREFIX) &&
				POST_FILE_RE.test(entry.path),
		);
		const results = [];
		const concurrency = 6;
		let cursor = 0;
		const client = this;
		async function worker() {
			while (cursor < entries.length) {
				const entry = entries[cursor++];
				results.push({
					path: entry.path.slice(POSTS_PREFIX.length),
					content: await client.getBlobText(entry.sha),
				});
			}
		}
		await Promise.all(
			Array.from({ length: Math.min(concurrency, entries.length) }, worker),
		);
		return results;
	}

	async commit({ message, puts, deletes }) {
		const putEntries = Object.entries(puts || {}).filter(
			([, content]) => content !== undefined && content !== null,
		);
		const deletePaths = (deletes || []).filter(
			(filePath) => !(filePath in (puts || {})),
		);
		if (!putEntries.length && !deletePaths.length) {
			return { sha: null, url: null, skipped: true };
		}

		for (let attempt = 0; attempt < 3; attempt++) {
			const { commitSha: parentSha, treeSha: baseTree } =
				await this.getBranchHead();
			let effectiveDeletes = deletePaths;
			if (deletePaths.length) {
				const remoteTree = await this.request(
					"GET",
					`/repos/${this.repo}/git/trees/${baseTree}?recursive=1`,
				);
				const existingPaths = new Set(
					(remoteTree.tree || []).map((entry) => entry.path),
				);
				effectiveDeletes = deletePaths.filter((filePath) =>
					existingPaths.has(filePath),
				);
			}
			if (!putEntries.length && !effectiveDeletes.length) {
				return { sha: null, url: null, skipped: true };
			}
			const tree = [];

			for (const [filePath, content] of putEntries) {
				const buffer = Buffer.isBuffer(content)
					? content
					: Buffer.from(content, "utf8");
				const blob = await this.request(
					"POST",
					`/repos/${this.repo}/git/blobs`,
					{ content: buffer.toString("base64"), encoding: "base64" },
				);
				tree.push({
					path: filePath,
					mode: "100644",
					type: "blob",
					sha: blob.sha,
				});
			}
			for (const filePath of effectiveDeletes) {
				tree.push({
					path: filePath,
					mode: "100644",
					type: "blob",
					sha: null,
				});
			}

			const newTree = await this.request(
				"POST",
				`/repos/${this.repo}/git/trees`,
				{ base_tree: baseTree, tree },
			);
			const newCommit = await this.request(
				"POST",
				`/repos/${this.repo}/git/commits`,
				{ message, tree: newTree.sha, parents: [parentSha] },
			);
			try {
				await this.request(
					"PATCH",
					`/repos/${this.repo}/git/refs/heads/${this.branchPath()}`,
					{ sha: newCommit.sha, force: false },
				);
				return {
					sha: newCommit.sha,
					url: `https://github.com/${this.repo}/commit/${newCommit.sha}`,
				};
			} catch (error) {
				if (error.status === 422 && attempt < 2) {
					await sleep(300);
					continue;
				}
				throw error;
			}
		}
		throw new Error("Failed to update branch after retries");
	}
}

export class LocalRepoClient {
	mode = "local";

	constructor(rootDir) {
		this.root = path.resolve(rootDir);
	}

	resolve(filePath) {
		const full = path.resolve(this.root, filePath);
		if (full !== this.root && !full.startsWith(this.root + path.sep)) {
			throw new Error(`Path escapes repository: ${filePath}`);
		}
		return full;
	}

	async getFileText(filePath) {
		try {
			return await fs.readFile(this.resolve(filePath), "utf8");
		} catch (error) {
			if (error.code === "ENOENT") return null;
			throw error;
		}
	}

	async getFileBuffer(filePath) {
		try {
			return await fs.readFile(this.resolve(filePath));
		} catch (error) {
			if (error.code === "ENOENT") return null;
			throw error;
		}
	}

	async getFileRevisions(paths) {
		const result = {};
		for (const filePath of new Set(paths || [])) {
			if (typeof filePath !== "string") continue;
			const buffer = await this.getFileBuffer(filePath);
			if (buffer) result[filePath] = gitBlobSha(buffer);
		}
		return result;
	}

	async listBlobEntries() {
		const results = [];
		for (const root of ["src/assets", "src/content", "public"]) {
			const rootDir = this.resolve(root);
			async function walk(dir, prefix) {
				let entries;
				try {
					entries = await fs.readdir(dir, { withFileTypes: true });
				} catch (error) {
					if (error.code === "ENOENT") return;
					throw error;
				}
				for (const entry of entries) {
					const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
					if (entry.isDirectory()) {
						await walk(path.join(dir, entry.name), relative);
					} else if (entry.isFile() && isAssetFilePath(relative)) {
						const stat = await fs.stat(path.join(dir, entry.name));
						results.push({
							path: relative,
							sha: null,
							size: stat.size,
							revision: String(stat.mtimeMs),
						});
					}
				}
			}
			await walk(rootDir, root);
		}
		return results.sort((a, b) => a.path.localeCompare(b.path));
	}

	async listPostFiles() {
		const results = [];
		const rootDir = this.resolve(POSTS_PREFIX);
		async function walk(dir, prefix) {
			let entries;
			try {
				entries = await fs.readdir(dir, { withFileTypes: true });
			} catch (error) {
				if (error.code === "ENOENT") return;
				throw error;
			}
			for (const entry of entries) {
				const relative = prefix + entry.name;
				if (entry.isDirectory()) {
					await walk(path.join(dir, entry.name), `${relative}/`);
				} else if (entry.isFile() && POST_FILE_RE.test(entry.name)) {
					results.push({
						path: relative,
						content: await fs.readFile(path.join(dir, entry.name), "utf8"),
					});
				}
			}
		}
		await walk(rootDir, "");
		return results.sort((a, b) => a.path.localeCompare(b.path));
	}

	async commit({ puts, deletes }) {
		const written = Object.entries(puts || {}).filter(
			([, content]) => content !== undefined && content !== null,
		);
		const removed = (deletes || []).filter(
			(filePath) => !(filePath in (puts || {})),
		);
		if (!written.length && !removed.length) {
			return { sha: null, url: null, skipped: true };
		}
		for (const [filePath, content] of written) {
			const full = this.resolve(filePath);
			await fs.mkdir(path.dirname(full), { recursive: true });
			const buffer = Buffer.isBuffer(content)
				? content
				: Buffer.from(content, "utf8");
			await fs.writeFile(full, buffer);
		}
		for (const filePath of removed) {
			await fs.rm(this.resolve(filePath), { force: true });
		}
		return { sha: null, url: null };
	}
}

export function createRepoClient(config) {
	if (config.repoMode === "local") {
		return new LocalRepoClient(config.localRepoPath);
	}
	return new GitHubRepoClient({
		repo: config.github.repo,
		branch: config.github.branch,
		token: config.github.token,
		apiBase: config.github.apiBase,
		timeoutMs: config.github.timeoutMs,
	});
}
