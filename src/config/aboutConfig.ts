// 由后台「关于页」管理，源数据在 ./generated/about.json。
import generated from "./generated/about.json";

const raw = generated as {
	title?: string;
	description?: string;
	content?: string;
};

export const aboutPageConfig: {
	title: string;
	description: string;
	content: string;
} = {
	title: raw.title ?? "",
	description: raw.description ?? "",
	content: raw.content ?? "",
};
