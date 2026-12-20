import { Marked } from "marked";
import sanitizeHtml from "sanitize-html";

const plainMarkdown = new Marked({ gfm: true, breaks: false });

const CALLOUT_TYPES = {
	note: "note",
	tip: "tip",
	important: "important",
	warning: "warning",
	caution: "caution",
};

const articleMarkdown = new Marked({
	gfm: true,
	breaks: false,
});

articleMarkdown.use({
	renderer: {
		blockquote(token) {
			const match =
				/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*\n?([\s\S]*)$/i.exec(
					(token.text || "").trimStart(),
				);
			if (!match) return plainMarkdown.parse(token.raw || token.text || "");
			const type = CALLOUT_TYPES[match[1].toLowerCase()] || "note";
			const inner = plainMarkdown.parse(match[2].trim());
			return `<div class="preview-callout preview-callout-${type}">\n${inner}\n</div>\n`;
		},
	},
});

const SANITIZE_OPTIONS = {
	allowedTags: [
		"a",
		"abbr",
		"b",
		"blockquote",
		"br",
		"caption",
		"code",
		"dd",
		"del",
		"details",
		"div",
		"dl",
		"dt",
		"em",
		"figcaption",
		"figure",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"hr",
		"i",
		"img",
		"input",
		"ins",
		"kbd",
		"li",
		"mark",
		"ol",
		"p",
		"pre",
		"s",
		"small",
		"span",
		"strong",
		"sub",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"tfoot",
		"th",
		"thead",
		"tr",
		"u",
		"ul",
	],
	allowedAttributes: {
		a: ["href", "name", "target", "rel", "title"],
		img: ["src", "alt", "title", "width", "height", "loading"],
		input: ["type", "checked", "disabled"],
		code: ["class"],
		pre: ["class"],
		span: ["class"],
		div: ["class"],
		th: ["align"],
		td: ["align"],
		details: ["open"],
	},
	allowedSchemes: ["http", "https", "mailto", "tel"],
	allowedSchemesByTag: { img: ["http", "https", "data"] },
	allowProtocolRelative: false,
	transformTags: {
		a: (tagName, attribs) => {
			const href = attribs.href || "";
			const external = /^https?:\/\//i.test(href);
			return {
				tagName,
				attribs: external
					? {
							...attribs,
							target: "_blank",
							rel: "noopener noreferrer nofollow",
						}
					: attribs,
			};
		},
		img: (tagName, attribs) => ({
			tagName,
			attribs: { ...attribs, loading: "lazy" },
		}),
	},
};

function stripFrontmatter(source) {
	if (!source.startsWith("---")) return source;
	const end = source.indexOf("\n---", 3);
	if (end === -1) return source;
	return source.slice(end + 4).replace(/^\r?\n/, "");
}

function plainTextFromHtml(html) {
	return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
		.replace(/&nbsp;/g, " ")
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'");
}

function countWords(text) {
	const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length;
	const latin =
		text.replace(/[\u3400-\u9fff]/g, " ").match(/[A-Za-z0-9]+/g)?.length || 0;
	return cjk + latin;
}

export function buildArticlePreview(content) {
	const source =
		typeof content === "string" ? content.replace(/\r\n/g, "\n") : "";
	const markdown = stripFrontmatter(source).trim();
	if (!markdown) {
		return { html: "", wordCount: 0, readingMinutes: 0 };
	}
	const rawHtml = articleMarkdown.parse(markdown);
	const html = sanitizeHtml(rawHtml, SANITIZE_OPTIONS);
	const words = countWords(plainTextFromHtml(html));
	const readingMinutes = words ? Math.max(1, Math.ceil(words / 275)) : 0;
	return { html, wordCount: words, readingMinutes };
}
