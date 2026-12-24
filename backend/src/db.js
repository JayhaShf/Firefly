import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS settings (
	key TEXT PRIMARY KEY,
	value TEXT NOT NULL,
	updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS posts (
	path TEXT PRIMARY KEY,
	title TEXT NOT NULL,
	slug TEXT NOT NULL,
	published TEXT NOT NULL,
	description TEXT NOT NULL DEFAULT '',
	image TEXT NOT NULL DEFAULT '',
	tags_json TEXT NOT NULL DEFAULT '[]',
	category TEXT NOT NULL DEFAULT '',
	pinned INTEGER NOT NULL DEFAULT 0,
	draft INTEGER NOT NULL DEFAULT 0,
	hidden INTEGER NOT NULL DEFAULT 0,
	lang TEXT NOT NULL DEFAULT '',
	extra_json TEXT NOT NULL DEFAULT '{}',
	content TEXT NOT NULL DEFAULT '',
	created_at TEXT NOT NULL,
	updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS media (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	filename TEXT UNIQUE NOT NULL,
	mime TEXT NOT NULL,
	size INTEGER NOT NULL,
	data BLOB NOT NULL,
	synced INTEGER NOT NULL DEFAULT 0,
	created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS outbox (
	id INTEGER PRIMARY KEY AUTOINCREMENT,
	path TEXT NOT NULL,
	action TEXT NOT NULL CHECK(action IN ('put', 'delete')),
	content BLOB,
	message TEXT NOT NULL,
	created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
	id TEXT PRIMARY KEY,
	login TEXT NOT NULL,
	csrf TEXT NOT NULL,
	created_at TEXT NOT NULL,
	expires_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS meta (
	key TEXT PRIMARY KEY,
	value TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS file_baselines (
	path TEXT PRIMARY KEY,
	revision TEXT NOT NULL,
	updated_at TEXT NOT NULL
);
`;

const nowIso = () => new Date().toISOString();

export class AdminDb {
	constructor(dataDir) {
		fs.mkdirSync(dataDir, { recursive: true });
		this.raw = new DatabaseSync(path.join(dataDir, "admin.db"));
		this.raw.exec("PRAGMA journal_mode = WAL;");
		this.raw.exec("PRAGMA foreign_keys = ON;");
		this.raw.exec(SCHEMA);
		const postColumns = new Set(
			this.raw
				.prepare("PRAGMA table_info(posts)")
				.all()
				.map((column) => column.name),
		);
		if (!postColumns.has("hidden")) {
			this.raw.exec(
				"ALTER TABLE posts ADD COLUMN hidden INTEGER NOT NULL DEFAULT 0",
			);
		}
	}

	close() {
		this.raw.close();
	}

	// ── meta ──────────────────────────────────────────────
	getMeta(key) {
		const row = this.raw
			.prepare("SELECT value FROM meta WHERE key = ?")
			.get(key);
		return row ? row.value : null;
	}

	setMeta(key, value) {
		this.raw
			.prepare(
				"INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
			)
			.run(key, value);
	}

	// ── repo baselines ───────────────────────────────────
	getBaseline(path) {
		const row = this.raw
			.prepare("SELECT revision FROM file_baselines WHERE path = ?")
			.get(path);
		return row ? row.revision : null;
	}

	setBaseline(path, revision) {
		this.raw
			.prepare(
				"INSERT INTO file_baselines (path, revision, updated_at) VALUES (?, ?, ?) ON CONFLICT(path) DO UPDATE SET revision = excluded.revision, updated_at = excluded.updated_at",
			)
			.run(path, revision, nowIso());
	}

	deleteBaseline(path) {
		this.raw.prepare("DELETE FROM file_baselines WHERE path = ?").run(path);
	}

	// ── settings ──────────────────────────────────────────
	getSetting(key) {
		const row = this.raw
			.prepare("SELECT value FROM settings WHERE key = ?")
			.get(key);
		return row ? row.value : null;
	}

	setSetting(key, value) {
		this.raw
			.prepare(
				"INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
			)
			.run(key, value, nowIso());
	}

	deleteSetting(key) {
		this.raw.prepare("DELETE FROM settings WHERE key = ?").run(key);
	}

	allSettings() {
		const rows = this.raw.prepare("SELECT key, value FROM settings").all();
		return Object.fromEntries(rows.map((row) => [row.key, row.value]));
	}

	// ── sessions ──────────────────────────────────────────
	createSession(id, login, csrf, expiresAt) {
		this.raw
			.prepare(
				"INSERT INTO sessions (id, login, csrf, created_at, expires_at) VALUES (?, ?, ?, ?, ?)",
			)
			.run(id, login, csrf, nowIso(), expiresAt);
	}

	getSession(id) {
		const row = this.raw
			.prepare("SELECT * FROM sessions WHERE id = ? AND expires_at > ?")
			.get(id, nowIso());
		return row || null;
	}

	deleteSession(id) {
		this.raw.prepare("DELETE FROM sessions WHERE id = ?").run(id);
	}

	cleanupExpiredSessions() {
		this.raw
			.prepare("DELETE FROM sessions WHERE expires_at <= ?")
			.run(nowIso());
	}

	// ── outbox ────────────────────────────────────────────
	outboxRows() {
		return this.raw.prepare("SELECT * FROM outbox ORDER BY id ASC").all();
	}

	enqueuePut(filePath, content, message) {
		const buffer = Buffer.isBuffer(content)
			? content
			: Buffer.from(content, "utf8");
		this.raw.prepare("DELETE FROM outbox WHERE path = ?").run(filePath);
		this.raw
			.prepare(
				"INSERT INTO outbox (path, action, content, message, created_at) VALUES (?, 'put', ?, ?, ?)",
			)
			.run(filePath, buffer, message, nowIso());
	}

	enqueueDelete(filePath, message) {
		this.raw.prepare("DELETE FROM outbox WHERE path = ?").run(filePath);
		this.raw
			.prepare(
				"INSERT INTO outbox (path, action, content, message, created_at) VALUES (?, 'delete', NULL, ?, ?)",
			)
			.run(filePath, message, nowIso());
	}

	getOutboxByPath(filePath) {
		return (
			this.raw
				.prepare("SELECT * FROM outbox WHERE path = ? ORDER BY id DESC LIMIT 1")
				.get(filePath) || null
		);
	}

	deleteOutboxRows(ids) {
		if (!ids.length) return;
		const placeholders = ids.map(() => "?").join(",");
		this.raw
			.prepare(`DELETE FROM outbox WHERE id IN (${placeholders})`)
			.run(...ids);
	}

	// ── posts ─────────────────────────────────────────────
	listPosts() {
		return this.raw
			.prepare(
				"SELECT path, title, slug, published, description, image, tags_json, category, pinned, draft, hidden, lang, extra_json, created_at, updated_at FROM posts ORDER BY published DESC, path ASC",
			)
			.all();
	}

	getPost(filePath) {
		return (
			this.raw.prepare("SELECT * FROM posts WHERE path = ?").get(filePath) ||
			null
		);
	}

	insertPost(post) {
		this.raw
			.prepare(
				`INSERT INTO posts (path, title, slug, published, description, image, tags_json, category, pinned, draft, hidden, lang, extra_json, content, created_at, updated_at)
				 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
			)
			.run(
				post.path,
				post.title,
				post.slug,
				post.published,
				post.description,
				post.image,
				JSON.stringify(post.tags || []),
				post.category,
				post.pinned ? 1 : 0,
				post.draft ? 1 : 0,
				post.hidden ? 1 : 0,
				post.lang,
				JSON.stringify(post.extra || {}),
				post.content,
				post.createdAt,
				post.updatedAt,
			);
	}

	updatePost(originalPath, post) {
		this.raw
			.prepare(
				`UPDATE posts SET title = ?, slug = ?, published = ?, description = ?, image = ?, tags_json = ?, category = ?, pinned = ?, draft = ?, hidden = ?, lang = ?, extra_json = ?, content = ?, updated_at = ?
				 WHERE path = ?`,
			)
			.run(
				post.title,
				post.slug,
				post.published,
				post.description,
				post.image,
				JSON.stringify(post.tags || []),
				post.category,
				post.pinned ? 1 : 0,
				post.draft ? 1 : 0,
				post.hidden ? 1 : 0,
				post.lang,
				JSON.stringify(post.extra || {}),
				post.content,
				post.updatedAt,
				originalPath,
			);
	}

	deletePost(filePath) {
		this.raw.prepare("DELETE FROM posts WHERE path = ?").run(filePath);
	}

	listPostTexts() {
		return this.raw
			.prepare("SELECT path, title, image, content, extra_json FROM posts")
			.all();
	}

	// ── media ─────────────────────────────────────────────
	insertMedia(record) {
		const result = this.raw
			.prepare(
				"INSERT INTO media (filename, mime, size, data, synced, created_at) VALUES (?, ?, ?, ?, ?, ?)",
			)
			.run(
				record.filename,
				record.mime,
				record.size,
				record.data,
				record.synced ? 1 : 0,
				record.createdAt,
			);
		return Number(result.lastInsertRowid);
	}

	listMedia() {
		return this.raw
			.prepare(
				"SELECT id, filename, mime, size, synced, created_at FROM media ORDER BY created_at DESC, id DESC",
			)
			.all();
	}

	totalMediaBytes() {
		const row = this.raw
			.prepare("SELECT COALESCE(SUM(size), 0) AS total FROM media")
			.get();
		return Number(row?.total || 0);
	}

	getMedia(filename) {
		return (
			this.raw
				.prepare("SELECT * FROM media WHERE filename = ?")
				.get(filename) || null
		);
	}

	markMediaSynced(filenames) {
		if (!filenames.length) return;
		const stmt = this.raw.prepare(
			"UPDATE media SET synced = 1 WHERE filename = ?",
		);
		for (const filename of filenames) stmt.run(filename);
	}

	deleteMedia(filename) {
		this.raw.prepare("DELETE FROM media WHERE filename = ?").run(filename);
	}
}
