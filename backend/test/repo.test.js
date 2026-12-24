import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { GitHubRepoClient, gitBlobSha, LocalRepoClient } from "../src/repo.js";

test("gitBlobSha matches git blob hashing and local revisions", async () => {
	const dir = mkdtempSync(path.join(tmpdir(), "firefly-repo-"));
	try {
		writeFileSync(path.join(dir, "a.txt"), "hello");
		const repo = new LocalRepoClient(dir);
		const revisions = await repo.getFileRevisions(["a.txt", "missing.txt"]);
		assert.equal(revisions["a.txt"], gitBlobSha(Buffer.from("hello")));
		assert.equal("missing.txt" in revisions, false);
		assert.match(revisions["a.txt"], /^[0-9a-f]{40}$/);
	} finally {
		rmSync(dir, { recursive: true, force: true });
	}
});

test("GitHubRepoClient aborts slow GitHub requests with ETIMEDOUT", async () => {
	const server = http.createServer((req, res) => {
		if (req.url?.includes("slow")) {
			setTimeout(() => {
				if (!res.writableEnded) res.end("{}");
			}, 300);
			return;
		}
		res.setHeader("Content-Type", "application/json");
		res.end(JSON.stringify({ ok: true }));
	});
	await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
	const { port } = server.address();
	const client = new GitHubRepoClient({
		repo: "owner/repo",
		branch: "master",
		token: "t",
		apiBase: `http://127.0.0.1:${port}`,
		timeoutMs: 60,
	});
	try {
		await assert.rejects(
			() => client.request("GET", "/slow-repos/owner/repo"),
			(error) =>
				error.code === "ETIMEDOUT" &&
				error.status === 504 &&
				/超时/.test(error.message),
		);
		await assert.rejects(
			() => client.requestRaw("/slow-raw/repos/owner/repo"),
			(error) => error.code === "ETIMEDOUT" && error.status === 504,
		);
	} finally {
		server.closeAllConnections?.();
		await new Promise((resolve) => server.close(resolve));
	}
});
