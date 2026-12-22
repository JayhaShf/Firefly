import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { dynamicItems } from "@/config/dynamicData";

const markdownImagePattern = /!\[([^\]]*)\]\((\S+?)(?:\s+["']([^"']*)["'])?\)/g;

function dynamicPlainText(markdown: string): string {
	return markdown
		.replace(/!\[[^\]]*\]\([^)]+\)/g, " ")
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/[#>*_`~[\]()-]/g, " ")
		.replace(/\s+/g, " ")
		.trim();
}

export async function GET(): Promise<Response> {
	const processor = await createMarkdownProcessor();
	const dynamics = [...dynamicItems].sort((a, b) => {
		if (a.pinned && !b.pinned) return -1;
		if (!a.pinned && b.pinned) return 1;
		return (Date.parse(b.published) || 0) - (Date.parse(a.published) || 0);
	});
	const data = await Promise.all(
		dynamics.map(async (item) => {
			const images: Array<{ alt: string; src: string; title?: string }> = [];
			const markdown = item.content.replace(
				markdownImagePattern,
				(_match, alt: string, src: string, title?: string) => {
					images.push({ alt, src, ...(title ? { title } : {}) });
					return "";
				},
			);
			const rendered = await processor.render(markdown);

			return {
				id: item.id,
				published: Date.parse(item.published) || 0,
				html: rendered.code,
				images,
				searchText: [dynamicPlainText(item.content), item.location]
					.filter(Boolean)
					.join(" ")
					.toLowerCase(),
				pinned: item.pinned,
				location: item.location.trim(),
			};
		}),
	);

	return new Response(JSON.stringify(data), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
}
