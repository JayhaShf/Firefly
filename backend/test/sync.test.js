import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { AdminDb } from "../src/db.js";
import { gitBlobSha } from "../src/repo.js";
import { SyncService } from "../src/sync.js";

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
