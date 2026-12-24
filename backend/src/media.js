import crypto from "node:crypto";
import path from "node:path";

export const EXT_MIME = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
	".gif": "image/gif",
	".ico": "image/x-icon",
	".bmp": "image/bmp",
	".mp3": "audio/mpeg",
	".wav": "audio/wav",
	".ogg": "audio/ogg",
	".m4a": "audio/mp4",
	".flac": "audio/flac",
	".aac": "audio/aac",
	".mp4": "video/mp4",
	".webm": "video/webm",
	".mov": "video/quicktime",
};

const UPLOADS_DIR = "public/uploads";

const asciiAt = (buffer, start, length) =>
	buffer.toString("ascii", start, start + length);
const hasBytesAt = (buffer, bytes, offset = 0) =>
	buffer.length >= offset + bytes.length &&
	bytes.every((byte, index) => buffer[offset + index] === byte);

const SIGNATURE_CHECKERS = {
	".png": (buffer) =>
		hasBytesAt(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
	".jpg": (buffer) => hasBytesAt(buffer, [0xff, 0xd8, 0xff]),
	".jpeg": (buffer) => hasBytesAt(buffer, [0xff, 0xd8, 0xff]),
	".webp": (buffer) =>
		asciiAt(buffer, 0, 4) === "RIFF" && asciiAt(buffer, 8, 4) === "WEBP",
	".avif": (buffer) =>
		asciiAt(buffer, 4, 4) === "ftyp" &&
		/avif|avis/.test(asciiAt(buffer, 8, 24)),
	".gif": (buffer) => /^GIF8[79]a$/.test(asciiAt(buffer, 0, 6)),
	".ico": (buffer) => hasBytesAt(buffer, [0x00, 0x00, 0x01, 0x00]),
	".bmp": (buffer) => asciiAt(buffer, 0, 2) === "BM",
	".mp3": (buffer) =>
		asciiAt(buffer, 0, 3) === "ID3" ||
		(buffer[0] === 0xff && (buffer[1] & 0xe0) === 0xe0),
	".wav": (buffer) =>
		asciiAt(buffer, 0, 4) === "RIFF" && asciiAt(buffer, 8, 4) === "WAVE",
	".ogg": (buffer) => asciiAt(buffer, 0, 4) === "OggS",
	".m4a": (buffer) => asciiAt(buffer, 4, 4) === "ftyp",
	".mp4": (buffer) => asciiAt(buffer, 4, 4) === "ftyp",
	".mov": (buffer) => asciiAt(buffer, 4, 4) === "ftyp",
	".webm": (buffer) => hasBytesAt(buffer, [0x1a, 0x45, 0xdf, 0xa3]),
	".flac": (buffer) => asciiAt(buffer, 0, 4) === "fLaC",
	".aac": (buffer) =>
		asciiAt(buffer, 0, 4) === "ADIF" ||
		(buffer[0] === 0xff && (buffer[1] & 0xf0) === 0xf0),
};

export function validateUploadedContent(ext, buffer) {
	const checker = SIGNATURE_CHECKERS[ext];
	if (!checker) {
		const error = new Error(`不支持的文件类型 ${ext}`);
		error.status = 415;
		throw error;
	}
	if (!checker(buffer)) {
		const error = new Error("文件内容与扩展名不匹配或文件已损坏");
		error.status = 400;
		throw error;
	}
}

export function decodeUploadBase64(data) {
	const base64 = data.includes(",") ? data.slice(data.indexOf(",") + 1) : data;
	const clean = base64.replace(/\s+/g, "");
	if (!clean || clean.length % 4 === 1 || /[^A-Za-z0-9+/=]/.test(clean)) {
		const error = new Error("文件内容不是有效的 Base64");
		error.status = 400;
		throw error;
	}
	return Buffer.from(clean, "base64");
}

function toMetadata(row) {
	if (!row) return null;
	return {
		id: row.id,
		filename: row.filename,
		mime: row.mime,
		size: row.size,
		synced: Boolean(row.synced),
		createdAt: row.created_at,
		url: `/api/media/file?name=${encodeURIComponent(row.filename)}`,
		publicUrl: `/uploads/${row.filename}`,
	};
}

function sanitizeOriginalName(originalName) {
	const base = path.basename(String(originalName || "file"));
	const ext = path.extname(base).toLowerCase();
	const stem = base.slice(0, base.length - ext.length);
	const safeStem =
		stem
			.normalize("NFKC")
			.replace(/[^\p{L}\p{N}._-]+/gu, "-")
			.replace(/-+/g, "-")
			.replace(/^[-.]+|[-.]+$/g, "")
			.slice(0, 80) || "file";
	return { safeStem, ext };
}

export function listMedia(db) {
	return db.listMedia().map(toMetadata);
}

export function getMediaFile(db, filename) {
	const row = db.getMedia(filename);
	if (!row) return null;
	return {
		filename: row.filename,
		mime: row.mime,
		size: row.size,
		data: Buffer.from(row.data),
	};
}

export async function uploadMedia({ db, sync, config, input }) {
	if (!input || typeof input !== "object") {
		throw new Error("上传参数无效");
	}
	if (typeof input.filename !== "string" || !input.filename.trim()) {
		throw new Error("缺少文件名");
	}
	if (typeof input.data !== "string" || !input.data) {
		throw new Error("缺少文件内容");
	}
	const { safeStem, ext } = sanitizeOriginalName(input.filename);
	if (ext === ".svg") {
		const error = new Error(
			"不支持上传 SVG 文件，请转换为 PNG 或 WebP 等位图格式后再上传",
		);
		error.status = 415;
		throw error;
	}
	const mime = EXT_MIME[ext];
	if (!mime) {
		throw new Error(
			`不支持的文件类型 ${ext || "(无扩展名)"}，支持图片 / 音频 / 视频常见格式`,
		);
	}
	const buffer = decodeUploadBase64(input.data);
	if (!buffer.length) throw new Error("文件内容为空");
	if (buffer.length > config.maxUploadBytes) {
		throw new Error(
			`文件过大，最大允许 ${Math.round(config.maxUploadBytes / 1024 / 1024)} MB`,
		);
	}
	validateUploadedContent(ext, buffer);
	const hash = crypto
		.createHash("sha256")
		.update(buffer)
		.digest("hex")
		.slice(0, 12);
	const filename = `${hash}-${safeStem}${ext}`;
	let row = db.getMedia(filename);
	let created = false;
	if (!row) {
		if (db.totalMediaBytes() + buffer.length > config.maxMediaBytes) {
			const error = new Error(
				`媒体库存储总量已达上限（${Math.round(config.maxMediaBytes / 1024 / 1024)} MB），请先清理旧媒体文件`,
			);
			error.status = 413;
			throw error;
		}
		db.insertMedia({
			filename,
			mime,
			size: buffer.length,
			data: buffer,
			synced: false,
			createdAt: new Date().toISOString(),
		});
		row = db.getMedia(filename);
		created = true;
	}
	db.enqueuePut(
		`${UPLOADS_DIR}/${filename}`,
		buffer,
		`chore: 上传媒体文件 ${filename}`,
	);
	row = db.getMedia(filename);
	return {
		media: toMetadata(row),
		created,
		sync: sync.queuedStatus(),
	};
}

export async function deleteMedia({ db, sync, filename }) {
	const row = db.getMedia(filename);
	if (!row) {
		const error = new Error("媒体文件不存在");
		error.status = 404;
		throw error;
	}
	db.deleteMedia(filename);
	db.enqueueDelete(
		`${UPLOADS_DIR}/${filename}`,
		`chore: 删除媒体文件 ${filename}`,
	);
	return { ok: true, filename, sync: sync.queuedStatus() };
}
