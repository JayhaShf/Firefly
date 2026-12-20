export const JSON_SETTING_FILES = {
	site: "src/config/generated/site.json",
	profile: "src/config/generated/profile.json",
	wallpaper: "src/config/generated/wallpaper.json",
	announcement: "src/config/generated/announcement.json",
	friends: "src/config/generated/friends.json",
	sponsor: "src/config/generated/sponsor.json",
	comment: "src/config/generated/comment.json",
	music: "src/config/generated/music.json",
	license: "src/config/generated/license.json",
};

export const FOOTER_FILE = "src/config/FooterConfig.html";

export const SETTING_KEYS = [...Object.keys(JSON_SETTING_FILES), "footer"];

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function isPlainObject(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

function describePath(pathParts) {
	return pathParts.length ? pathParts.join(".") : "value";
}

function validateLike(template, value, pathParts, options = {}) {
	const at = describePath(pathParts);
	if (Array.isArray(template)) {
		if (!Array.isArray(value)) {
			if (options.allowStringOrArray && typeof value === "string") return;
			throw new Error(`${at} 应为数组`);
		}
		let itemTemplate = null;
		if (template.length > 0) {
			if (template.every(isPlainObject)) {
				const commonKeys = Object.keys(template[0]).filter((key) =>
					template.every((item) => key in item),
				);
				itemTemplate = Object.fromEntries(
					commonKeys.map((key) => [key, template[0][key]]),
				);
			} else {
				itemTemplate = template[0];
			}
		}
		for (const [index, item] of value.entries()) {
			if (itemTemplate !== null) {
				validateLike(itemTemplate, item, [...pathParts, index], options);
			} else if (
				item !== null &&
				typeof item !== "string" &&
				typeof item !== "number" &&
				typeof item !== "boolean" &&
				!isPlainObject(item) &&
				!Array.isArray(item)
			) {
				throw new Error(`${at} 含有无效元素`);
			} else if (Array.isArray(item)) {
				throw new Error(`${at} 不支持嵌套数组`);
			}
		}
		return;
	}
	if (isPlainObject(template)) {
		if (!isPlainObject(value)) {
			throw new Error(`${at} 应为对象`);
		}
		for (const key of Object.keys(value)) {
			if (FORBIDDEN_KEYS.has(key)) {
				throw new Error(`${at}.${key} 是禁止使用的字段`);
			}
		}
		for (const key of Object.keys(template)) {
			if (!(key in value)) {
				throw new Error(`${at}.${key} 缺失`);
			}
			validateLike(template[key], value[key], [...pathParts, key], options);
		}
		return;
	}
	if (typeof template === "number") {
		if (typeof value !== "number" || !Number.isFinite(value)) {
			throw new Error(`${at} 应为数字`);
		}
		return;
	}
	if (typeof template === "boolean") {
		if (typeof value !== "boolean") {
			throw new Error(`${at} 应为布尔值`);
		}
		return;
	}
	if (typeof template === "string") {
		if (typeof value !== "string") {
			throw new Error(`${at} 应为字符串`);
		}
		return;
	}
	if (value === undefined) {
		throw new Error(`${at} 无效`);
	}
}

function assertOneOf(value, allowed, label) {
	if (!allowed.includes(value)) {
		throw new Error(`${label} 只能是 ${allowed.join(" / ")}`);
	}
}

function assertStringArray(value, label) {
	if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
		throw new Error(`${label} 应为字符串数组`);
	}
}

export function validateSetting(key, value, template) {
	if (key === "footer") {
		if (typeof value !== "string") {
			throw new Error("footer 应为 HTML 字符串");
		}
		return value;
	}
	if (!(key in JSON_SETTING_FILES)) {
		throw new Error(`未知配置项: ${key}`);
	}
	if (!isPlainObject(value)) {
		throw new Error("配置应为 JSON 对象");
	}
	const options =
		key === "wallpaper" ? { allowStringOrArray: true } : undefined;
	validateLike(template, value, [], options);

	// 额外的枚举 / 语义校验，避免保存后构建失败
	if (key === "site") {
		assertOneOf(
			value.themeColor?.defaultMode,
			["light", "dark", "system"],
			"themeColor.defaultMode",
		);
		const hue = value.themeColor?.hue;
		if (typeof hue !== "number" || hue < 0 || hue > 360) {
			throw new Error("themeColor.hue 应在 0-360 之间");
		}
		if (typeof value.title !== "string" || !value.title.trim()) {
			throw new Error("站点标题不能为空");
		}
		try {
			const url = new URL(value.site_url);
			if (!["http:", "https:"].includes(url.protocol)) {
				throw new Error("protocol");
			}
			if (url.pathname !== "/" || url.search || url.hash) {
				throw new Error("site_url 应只包含协议、域名和端口，不要带路径");
			}
		} catch {
			throw new Error("site_url 不是有效的 http(s) 地址");
		}
		if (
			typeof value.siteStartDate !== "string" ||
			!/^\d{4}-\d{2}-\d{2}$/.test(value.siteStartDate)
		) {
			throw new Error("siteStartDate 应为 YYYY-MM-DD");
		}
		assertStringArray(value.keywords, "keywords");
		validateLike(
			{
				title: "",
				logo: { type: "", value: "", valueDark: "", alt: "" },
			},
			value.navbar,
			["navbar"],
		);
		assertOneOf(
			value.navbar.logo.type,
			["icon", "image", "url"],
			"navbar.logo.type",
		);
	}
	if (key === "wallpaper") {
		assertOneOf(
			value.mode,
			["banner", "fullscreen", "overlay", "none"],
			"wallpaper.mode",
		);
		for (const field of ["desktop", "mobile"]) {
			const src = value.src?.[field];
			if (
				typeof src !== "string" &&
				!(Array.isArray(src) && src.every((item) => typeof item === "string"))
			) {
				throw new Error(`src.${field} 应为字符串或字符串数组`);
			}
		}
		assertOneOf(
			value.common?.playerMode,
			["order", "random"],
			"common.playerMode",
		);
		assertStringArray(value.common?.homeText?.subtitle, "homeText.subtitle");
		assertOneOf(
			value.common?.carousel?.transitionEffect,
			["fade", "zoom", "slide", "kenburns"],
			"common.carousel.transitionEffect",
		);
		assertOneOf(
			value.banner?.navbar?.transparentMode,
			["semi", "semifull", "none"],
			"banner.navbar.transparentMode",
		);
		assertOneOf(
			value.fullscreen?.layout,
			["classic", "hero"],
			"fullscreen.layout",
		);
		assertOneOf(
			value.fullscreen?.navbar?.transparentMode,
			["semi", "semifull", "none"],
			"fullscreen.navbar.transparentMode",
		);
	}
	if (key === "profile") {
		if (typeof value.name !== "string" || !value.name.trim()) {
			throw new Error("名字不能为空");
		}
	}
	if (key === "profile" || key === "friends" || key === "sponsor") {
		// no additional checks beyond structure
	}
	if (key === "comment") {
		assertOneOf(
			value.type,
			["none", "twikoo", "waline", "artalk", "giscus", "disqus"],
			"comment.type",
		);
	}
	if (key === "music") {
		assertOneOf(value.mode, ["local", "meting"], "music.mode");
		assertOneOf(value.playMode, ["list", "one", "random"], "music.playMode");
		if (
			typeof value.volume !== "number" ||
			value.volume < 0 ||
			value.volume > 1
		) {
			throw new Error("music.volume 应在 0-1 之间");
		}
		assertOneOf(
			value.meting?.server,
			["netease", "tencent", "kugou", "xiami", "baidu"],
			"meting.server",
		);
		assertOneOf(
			value.meting?.type,
			["song", "playlist", "album", "search", "artist"],
			"meting.type",
		);
	}
	if (key === "friends") {
		if (!Array.isArray(value.friends)) {
			throw new Error("friends 应为数组");
		}
		for (const friend of value.friends) {
			if (typeof friend.title !== "string") {
				throw new Error("友链 title 应为字符串");
			}
			if (typeof friend.siteurl !== "string") {
				throw new Error("友链 siteurl 应为字符串");
			}
			if (
				!Array.isArray(friend.tags) ||
				friend.tags.some((tag) => typeof tag !== "string")
			) {
				throw new Error("友链 tags 应为字符串数组");
			}
		}
	}
	return JSON.parse(JSON.stringify(value));
}

export function serializeSetting(key, value) {
	if (key === "footer") return value;
	return `${JSON.stringify(value, null, "\t")}\n`;
}

export function settingFilePath(key) {
	return key === "footer" ? FOOTER_FILE : JSON_SETTING_FILES[key];
}
