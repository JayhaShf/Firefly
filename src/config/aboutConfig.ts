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
