// 由后台「动态」管理，源数据在 ./generated/dynamic.json；同目录 dynamicConfig.ts 保留代码级行为配置。
import generated from "./generated/dynamic.json";

export type DynamicItemData = {
	id: string;
	published: string;
	pinned: boolean;
	location: string;
	content: string;
};

type RawDynamicItem = {
	id?: string;
	published?: string;
	pinned?: boolean;
	location?: string;
	content?: string;
};

const raw = generated as {
	title?: string;
	description?: string;
	items?: RawDynamicItem[];
};

export const dynamicPageConfig: { title: string; description: string } = {
	title: raw.title ?? "",
	description: raw.description ?? "",
};

// 动态条目（来自 src/config/generated/dynamic.json，可在后台编辑）
export const dynamicItems: DynamicItemData[] = (raw.items ?? [])
	.map((item, index) => ({
		id: item.id?.trim() || `dynamic-${index + 1}`,
		published: item.published ?? "",
		pinned: item.pinned === true,
		location: item.location ?? "",
		content: item.content ?? "",
	}))
	.filter((item) => item.content.trim() !== "");
