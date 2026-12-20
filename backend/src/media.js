import crypto from "node:crypto";
import path from "node:path";

export const EXT_MIME = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
	".gif": "image/gif",
	".svg": "image/svg+xml",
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
	const mime = EXT_MIME[ext];
	if (!mime) {
		throw new Error(
			`不支持的文件类型 ${ext || "(无扩展名)"}，支持图片 / 音频 / 视频常见格式`,
		);
	}
	const base64 = input.data.includes(",")
		? input.data.slice(input.data.indexOf(",") + 1)
		: input.data;
	const buffer = Buffer.from(base64, "base64");
	if (!buffer.length) throw new Error("文件内容为空");
	if (buffer.length > config.maxUploadBytes) {
		throw new Error(
			`文件过大，最大允许 ${Math.round(config.maxUploadBytes / 1024 / 1024)} MB`,
		);
	}
	const hash = crypto
		.createHash("sha256")
		.update(buffer)
		.digest("hex")
		.slice(0, 12);
	const filename = `${hash}-${safeStem}${ext}`;
	let row = db.getMedia(filename);
	let created = false;
	if (!row) {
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
	const syncResult = await sync.publishPut(
		`${UPLOADS_DIR}/${filename}`,
		buffer,
		`chore: 上传媒体文件 ${filename}`,
	);
	row = db.getMedia(filename);
	return {
		media: toMetadata(row),
		created,
		sync: syncResult,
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
	const syncResult = await sync.publishDelete(
		`${UPLOADS_DIR}/${filename}`,
		`chore: 删除媒体文件 ${filename}`,
	);
	return { ok: true, filename, sync: syncResult };
}
