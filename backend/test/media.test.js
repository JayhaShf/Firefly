import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { AdminDb } from "../src/db.js";
import { uploadMedia } from "../src/media.js";

const tinyPng = Buffer.from([
	0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x00,
]);

async function withDb(fn) {
	const dir = mkdtempSync(path.join(tmpdir(), "firefly-media-"));
	const db = new AdminDb(dir);
	const sync = { queuedStatus: () => ({ ok: true, queued: true }) };
	try {
		return await fn({ db, sync, dir });
	} finally {
		db.close();
		rmSync(dir, { recursive: true, force: true });
	}
}

test("media upload accepts PNG signatures and rejects SVG", async () => {
	await withDb(async ({ db, sync }) => {
		const config = { maxUploadBytes: 1024, maxMediaBytes: 4096 };
		const result = await uploadMedia({
			db,
			sync,
			config,
			input: {
				filename: "avatar.png",
				data: `data:image/png;base64,${tinyPng.toString("base64")}`,
			},
		});
		assert.equal(result.created, true);
		assert.equal(result.media.mime, "image/png");

		await assert.rejects(
			() =>
				uploadMedia({
					db,
					sync,
					config,
					input: {
						filename: "xss.svg",
						data: Buffer.from("<svg></svg>").toString("base64"),
					},
				}),
			(error) => error.status === 415 && /SVG/.test(error.message),
		);
	});
});

test("media upload rejects content whose signature does not match extension", async () => {
	await withDb(async ({ db, sync }) => {
		const config = { maxUploadBytes: 1024, maxMediaBytes: 4096 };
		await assert.rejects(
			() =>
				uploadMedia({
					db,
					sync,
					config,
					input: {
						filename: "fake.png",
						data: Buffer.from("not an image").toString("base64"),
					},
				}),
			(error) => error.status === 400 && /扩展名/.test(error.message),
		);
	});
});

test("media upload enforces total BLOB quota and pending upload dedupe", async () => {
	await withDb(async ({ db, sync }) => {
		const config = {
			maxUploadBytes: 1024,
			maxMediaBytes: tinyPng.length,
		};
		const payload = {
			base: tinyPng.toString("base64"),
		};
		await uploadMedia({
			db,
			sync,
			config,
			input: { filename: "one.png", data: payload.base },
		});
		const duplicate = await uploadMedia({
			db,
			sync,
			config,
			input: { filename: "one.png", data: payload.base },
		});
		assert.equal(duplicate.created, false);
		await assert.rejects(
			() =>
				uploadMedia({
					db,
					sync,
					config,
					input: { filename: "two.png", data: payload.base },
				}),
			(error) => error.status === 413 && /上限/.test(error.message),
		);
	});
});
