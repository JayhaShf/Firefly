// 由后台「相册」管理，源数据在 ./generated/gallery.json。
import type { GalleryConfig } from "@/types/galleryConfig";
import generated from "./generated/gallery.json";

type RawGalleryAlbum = {
	id?: string;
	name?: string;
	description?: string;
	date?: string;
	location?: string;
	tags?: string[];
	cover?: string;
	password?: string;
	passwordHint?: string;
	photos?: string[];
};

const raw = generated as {
	title?: string;
	description?: string;
	columnWidth?: number;
	albums?: RawGalleryAlbum[];
};

// 相册配置（来自 src/config/generated/gallery.json，可在后台编辑）
export const galleryConfig: GalleryConfig = {
	title: raw.title ?? "",
	description: raw.description ?? "",
	columnWidth: raw.columnWidth || 240,
	albums: (raw.albums ?? []).map((album) => ({
		id: album.id?.trim() ?? "",
		name: album.name?.trim() ?? "",
		description: album.description ?? "",
		location: album.location ?? "",
		date: album.date ?? "",
		tags: album.tags ?? [],
		cover: album.cover ?? "",
		password: album.password ?? "",
		passwordHint: album.passwordHint ?? "",
		photos: (album.photos ?? []).filter((photo) => photo.trim() !== ""),
	})),
};
