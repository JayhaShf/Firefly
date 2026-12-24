import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
	collectUploadReferences,
	JSON_SETTING_FILES,
	mergeSettingDefaults,
	SETTING_KEYS,
	validateSetting,
} from "../src/settings.js";

const rootDir = path.resolve(
	path.dirname(fileURLToPath(import.meta.url)),
	"../..",
);

function readSetting(key) {
	return JSON.parse(
		readFileSync(path.join(rootDir, JSON_SETTING_FILES[key]), "utf8"),
	);
}

test("all generated JSON settings validate against their schema", () => {
	for (const key of Object.keys(JSON_SETTING_FILES)) {
		const value = readSetting(key);
		assert.doesNotThrow(() => validateSetting(key, value, value), key);
	}
	assert.ok(SETTING_KEYS.includes("footer"));
});

test("validateSetting rejects invalid site semantics", () => {
	const site = structuredClone(readSetting("site"));
	assert.throws(
		() => validateSetting("site", { ...site, title: "  " }, site),
		/站点标题不能为空/,
	);
	assert.throws(
		() => validateSetting("site", { ...site, site_url: "ftp://x" }, site),
		/site_url/,
	);
	assert.throws(
		() =>
			validateSetting(
				"site",
				{
					...site,
					themeColor: {
						...site.themeColor,
						rgb: { r: 256, g: 0, b: 0 },
					},
				},
				site,
			),
		/themeColor\.rgb/,
	);
});

test("mergeSettingDefaults fills missing fields without dropping existing ones", () => {
	const template = { title: "t", flags: [{}], nested: { a: 1, b: "x" } };
	const merged = mergeSettingDefaults(template, {
		title: "custom",
		flags: [{ extra: true }],
		nested: { a: 2 },
	});
	assert.deepEqual(merged, {
		title: "custom",
		flags: [{ extra: true }],
		nested: { a: 2, b: "x" },
	});
});

test("collectUploadReferences finds nested upload paths only", () => {
	const refs = collectUploadReferences({
		avatar: "/uploads/a.webp?v=1",
		list: [
			"/uploads/b.png",
			"https://example.com/uploads/c.png",
			"/favicon/x.png",
		],
		nested: { qr: "/uploads/qr.png" },
	});
	assert.deepEqual(refs, [
		"/uploads/a.webp",
		"/uploads/b.png",
		"/uploads/qr.png",
	]);
});
