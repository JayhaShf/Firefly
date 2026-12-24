import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { AdminDb } from "../src/db.js";
import { gitBlobSha, LocalRepoClient } from "../src/repo.js";
import { serializeSetting } from "../src/settings.js";
import { SyncService, seedFromRepo } from "../src/sync.js";

class FakeRepo {
	mode = "local";

	constructor(files = {}) {
		this.files = new Map(Object.entries(files));
		this.commits = 0;
	}

	async getFileRevisions(paths) {
		const result = {};
		for (const filePath of paths) {
			const content = this.files.get(filePath);
			if (content !== undefined) result[filePath] = gitBlobSha(content);
		}
		return result;
	}

	async getFileBuffer(filePath) {
		const content = this.files.get(filePath);
		return content === undefined ? null : Buffer.from(content);
	}

	async commit({ puts, deletes }) {
		this.commits += 1;
		for (const [filePath, content] of Object.entries(puts)) {
			this.files.set(filePath, Buffer.from(content).toString("utf8"));
		}
		for (const filePath of deletes) this.files.delete(filePath);
		return { sha: "commit-sha", url: null };
	}
}

async function withDb(fn) {
	const dir = mkdtempSync(path.join(tmpdir(), "firefly-sync-"));
	const db = new AdminDb(dir);
	try {
		return await fn(db);
	} finally {
		db.close();
		rmSync(dir, { recursive: true, force: true });
	}
}

test("sync commits queued files and updates baselines", async () => {
	await withDb(async (db) => {
		const repo = new FakeRepo({ "src/a.txt": "base" });
		db.setBaseline("src/a.txt", gitBlobSha("base"));
		db.enqueuePut("src/a.txt", "updated", "chore: update a");
		const sync = new SyncService({ db, repoClient: repo, config: {} });
		const result = await sync.flush();
		assert.equal(result.ok, true);
		assert.equal(result.synced, true);
		assert.equal(repo.files.get("src/a.txt"), "updated");
		assert.equal(db.outboxRows().length, 0);
		assert.equal(db.getBaseline("src/a.txt"), gitBlobSha("updated"));
	});
});

test("sync refuses to overwrite files changed externally", async () => {
	await withDb(async (db) => {
		const repo = new FakeRepo({ "src/a.txt": "base" });
		db.setBaseline("src/a.txt", gitBlobSha("base"));
		db.enqueuePut("src/a.txt", "local-change", "chore: update a");
		repo.files.set("src/a.txt", "external-change");
		const sync = new SyncService({ db, repoClient: repo, config: {} });
		const result = await sync.attemptFlush();
		assert.equal(result.ok, false);
		assert.equal(result.conflict, true);
		assert.equal(result.code, "CONFLICT");
		assert.equal(repo.commits, 0);
		assert.equal(repo.files.get("src/a.txt"), "external-change");
		assert.equal(db.outboxRows().length, 1);
	});
});

test("conflicts can be refreshed to keep local changes", async () => {
	await withDb(async (db) => {
		const repo = new FakeRepo({ "src/a.txt": "base" });
		db.setBaseline("src/a.txt", gitBlobSha("base"));
		db.enqueuePut("src/a.txt", "local-change", "chore: update a");
		repo.files.set("src/a.txt", "external-change");
		const sync = new SyncService({ db, repoClient: repo, config: {} });
		const info = await sync.getConflicts();
		assert.equal(info.conflicts.length, 1);
		const resolved = await sync.resolveConflicts("use_local");
		assert.equal(resolved.resolved[0], "src/a.txt");
		assert.equal(db.outboxRows().length, 1);
		assert.equal(db.getBaseline("src/a.txt"), gitBlobSha("external-change"));
		const flushed = await sync.flush();
		assert.equal(flushed.ok, true);
		assert.equal(repo.files.get("src/a.txt"), "local-change");
	});
});

test("use_remote restores remote settings and clears conflicting outbox rows", async () => {
	await withDb(async (db) => {
		const footerPath = "src/config/FooterConfig.html";
		const repo = new FakeRepo({ [footerPath]: "<footer>remote</footer>" });
		db.setSetting("footer", "<footer>base</footer>");
		db.setBaseline(footerPath, gitBlobSha("<footer>base</footer>"));
		db.enqueuePut(footerPath, "<footer>local</footer>", "chore: update footer");
		repo.files.set(footerPath, "<footer>remote</footer>");
		const sync = new SyncService({ db, repoClient: repo, config: {} });
		const resolved = await sync.resolveConflicts("use_remote");
		assert.equal(resolved.reloadRequired, true);
		assert.equal(resolved.pending, 0);
		assert.equal(db.getSetting("footer"), "<footer>remote</footer>");
		assert.equal(
			db.getBaseline(footerPath),
			gitBlobSha("<footer>remote</footer>"),
		);
		const info = await sync.getConflicts();
		assert.equal(info.conflicts.length, 0);
	});
});

test("legacy hue theme settings migrate to RGB during repo seed", async () => {
	await withDb(async (db) => {
		const repoRoot = path.resolve(
			path.dirname(fileURLToPath(import.meta.url)),
			"../..",
		);
		const site = JSON.parse(
			readFileSync(
				path.join(repoRoot, "src/config/generated/site.json"),
				"utf8",
			),
		);
		site.themeColor = {
			hue: 165,
			defaultMode: "system",
			autoHue: false,
		};
		db.setSetting("site", serializeSetting("site", site));
		await seedFromRepo(db, new LocalRepoClient(repoRoot));
		const migrated = JSON.parse(db.getSetting("site"));
		assert.deepEqual(migrated.themeColor.rgb, {
			r: 48,
			g: 219,
			b: 177,
		});
		assert.equal("hue" in migrated.themeColor, false);
		assert.equal("autoHue" in migrated.themeColor, false);
		assert.equal(migrated.themeColor.autoColor, false);
	});
});

test("sync detects timed-out GitHub fetches as timeout errors", async () => {
	await withDb(async (db) => {
		const repo = new FakeRepo();
		repo.getFileRevisions = async () => {
			const error = new Error("GitHub API 请求超时");
			error.code = "ETIMEDOUT";
			error.status = 504;
			throw error;
		};
		db.enqueuePut("src/new.txt", "new", "chore: add file");
		const sync = new SyncService({ db, repoClient: repo, config: {} });
		const result = await sync.attemptFlush();
		assert.equal(result.ok, false);
		assert.equal(result.timeout, true);
		assert.equal(result.code, "ETIMEDOUT");
		assert.equal(db.outboxRows().length, 1);
	});
});
