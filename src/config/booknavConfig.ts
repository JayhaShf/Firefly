// 由后台「书签导航」管理，源数据在 ./generated/booknav.json。
import type { BooknavGroup, BooknavPageConfig } from "../types/booknavConfig";
import generated from "./generated/booknav.json";

type RawBooknavItem = {
	title?: string;
	url?: string;
	desc?: string;
	icon?: string;
	weight?: number;
	enabled?: boolean;
};

type RawBooknavGroup = {
	id?: string;
	name?: string;
	icon?: string;
	desc?: string;
	weight?: number;
	enabled?: boolean;
	items?: RawBooknavItem[];
};

const raw = generated as {
	title?: string;
	description?: string;
	favicon?: { enabled?: boolean; api?: string };
	groups?: RawBooknavGroup[];
};

// 书签导航页面配置
export const booknavPageConfig: BooknavPageConfig = {
	title: raw.title ?? "",
	description: raw.description ?? "",
	favicon: {
		enabled: raw.favicon?.enabled !== false,
		api: raw.favicon?.api || "https://a.favicon.im/{domain}",
	},
};

// 书签导航分组配置（来自 src/config/generated/booknav.json，可在后台编辑）
export const booknavConfig: BooknavGroup[] = (raw.groups ?? []).map(
	(group) => ({
		id: group.id ?? "",
		name: group.name ?? "",
		icon: group.icon ?? "",
		desc: group.desc ?? "",
		weight: group.weight ?? 0,
		enabled: group.enabled !== false,
		items: (group.items ?? []).map((item) => ({
			title: item.title ?? "",
			url: item.url ?? "",
			desc: item.desc ?? "",
			icon: item.icon ?? "",
			weight: item.weight ?? 0,
			enabled: item.enabled !== false,
		})),
	}),
);
