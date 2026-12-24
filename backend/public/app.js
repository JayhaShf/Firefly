const appEl = document.getElementById("app");

const TABS = [
	{ id: "posts", label: "文章", group: "内容管理" },
	{ id: "media", label: "媒体库", group: "内容管理" },
	{ id: "dynamic", label: "动态", group: "我的页面" },
	{ id: "projects", label: "项目", group: "我的页面" },
	{ id: "gallery", label: "相册", group: "我的页面" },
	{ id: "booknav", label: "书签导航", group: "我的页面" },
	{ id: "about", label: "关于页", group: "我的页面" },
	{ id: "site", label: "站点设置", group: "站点配置" },
	{ id: "profile", label: "个人资料", group: "站点配置" },
	{ id: "wallpaper", label: "壁纸与横幅", group: "站点配置" },
	{ id: "announcement", label: "公告", group: "站点配置" },
	{ id: "footer", label: "页脚 HTML", group: "站点配置" },
	{ id: "friends", label: "友链", group: "互动与内容" },
	{ id: "sponsor", label: "打赏", group: "互动与内容" },
	{ id: "comment", label: "评论", group: "互动与内容" },
	{ id: "music", label: "音乐", group: "互动与内容" },
	{ id: "license", label: "许可证", group: "扩展配置" },
];

const FIELD_LABELS = {
	title: "标题",
	subtitle: "副标题",
	description: "描述",
	keywords: "关键词",
	slug: "URL 标识",
	published: "发布日期",
	pinned: "置顶",
	draft: "草稿",
	order: "排序权重",
	status: "状态",
	body: "正文 (Markdown)",
	items: "条目列表",
	groups: "书签分组",
	albums: "相册列表",
	id: "唯一标识",
	photos: "照片地址列表",
	password: "访问密码",
	passwordHint: "密码提示",
	label: "按钮文字",
	location: "地点",
	site_url: "站点 URL",
	siteStartDate: "站点开始日期",
	themeColor: "主题色",
	hue: "色相 (0-360)",
	defaultMode: "默认模式",
	favicon: "站点图标",
	navbar: "导航栏",
	logo: "Logo",
	value: "值 / 路径",
	valueDark: "深色模式值 / 路径",
	alt: "替代文本",
	type: "类型",
	avatar: "头像",
	name: "名称",
	bio: "简介",
	links: "链接列表",
	icon: "图标",
	url: "地址",
	showName: "显示名称",
	mode: "模式",
	playerEnable: "启用背景视频",
	src: "背景资源",
	desktop: "桌面壁纸",
	mobile: "移动壁纸",
	playerUrl: "背景视频地址",
	common: "通用设置",
	dimOpacity: "壁纸遮罩暗度 (0-1)",
	playerMode: "视频播放模式",
	homeText: "首页横幅文字",
	enable: "启用",
	titleSize: "主标题字号",
	subtitleSize: "副标题字号",
	typewriter: "打字机效果",
	speed: "打字速度 (ms)",
	deleteSpeed: "删除速度 (ms)",
	pauseTime: "停顿时间 (ms)",
	linksEnable: "显示链接图标",
	carousel: "壁纸轮播",
	interval: "轮播间隔 (ms)",
	transitionEffect: "过渡效果",
	waves: "水波纹",
	gradient: "渐变过渡",
	height: "高度",
	banner: "横幅模式设置",
	postInfo: "文章横幅信息",
	position: "图片焦点位置",
	transparentMode: "导航栏透明模式",
	blur: "模糊度",
	overlay: "覆盖模式参数",
	zIndex: "层级",
	opacity: "壁纸透明度",
	cardOpacity: "卡片透明度",
	fullscreen: "全屏模式设置",
	layout: "布局",
	blurRamp: "模糊渐变",
	content: "公告内容",
	closable: "可关闭",
	link: "链接",
	text: "文本",
	external: "外部链接",
	page: "友链页面",
	showCustomContent: "显示自定义内容",
	showComment: "显示评论区",
	randomizeSort: "随机排序",
	friends: "友链列表",
	imgurl: "头像图片",
	desc: "描述",
	siteurl: "站点地址",
	tags: "标签",
	weight: "权重",
	enabled: "启用",
	usage: "打赏用途说明",
	showSponsorsList: "显示打赏者列表",
	showButtonInPost: "文章底部显示打赏按钮",
	methods: "打赏方式",
	qrCode: "收款码图片",
	sponsors: "打赏者列表",
	amount: "金额",
	date: "日期",
	comment: "评论设置",
	twikoo: "Twikoo",
	waline: "Waline",
	artalk: "Artalk",
	giscus: "Giscus",
	disqus: "Disqus",
	envId: "环境 ID",
	lang: "语言",
	visitorCount: "访问量统计",
	jsUrl: "JS 地址",
	cssUrl: "CSS 地址",
	serverURL: "服务端地址",
	emoji: "表情地址",
	login: "登录模式",
	server: "服务端",
	locale: "语言",
	repo: "仓库",
	repoId: "仓库 ID",
	category: "分类",
	categoryId: "分类 ID",
	mapping: "映射方式",
	strict: "严格模式",
	reactionsEnabled: "反应功能",
	emitMetadata: "元数据",
	inputPosition: "输入位置",
	loading: "加载方式",
	shortname: "Shortname",
	showInNavbar: "导航栏显示",
	showInSidebar: "侧边栏显示",
	volume: "音量 (0-1)",
	playMode: "播放模式",
	showLyrics: "显示歌词",
	showFloatingLyrics: "悬浮歌词",
	meting: "Meting API",
	api: "API 地址",
	auth: "认证 Token",
	fallbackApis: "备用 API 列表",
	local: "本地音乐",
	playlist: "播放列表",
	artist: "歌手",
	cover: "封面图",
	lrc: "歌词",
	pageWidth: "页面整体宽度 (rem)",
	card: "卡片样式",
	border: "启用卡片边框与阴影",
	followTheme: "跟随主题色",
	timezone: "站点时区",
	pages: "页面开关",
	booknav: "书签导航页面",
	guestbook: "留言板页面",
	dynamic: "动态页面",
	projects: "项目展示页面",
	gallery: "相册页面",
	bilibili: "哔哩哔哩追番页面",
	bangumi: "番组计划页面",
	vndb: "VNDB 页面",
	mal: "MyAnimeList 页面",
	sponsor: "打赏页面",
	categoryBar: "分类导航栏",
	categoryStyle: "分类按钮样式",
	tagStyle: "标签样式",
	foldArticle: "归档折叠非最新年份",
	postListLayout: "文章列表布局",
	mobileDefaultMode: "移动端默认布局",
	coverPosition: "列表封面位置",
	descriptionLines: "简介显示行数 (0 不截断)",
	showStatsIcons: "统计显示图标",
	tagsPosition: "标签显示位置",
	tagsBottomStyle: "底部标签样式",
	meta: "元数据项",
	stats: "统计项",
	showPublished: "显示发布日期",
	showCategory: "显示分类",
	showTags: "显示标签",
	tagCount: "标签数量 (0 不限制)",
	showWords: "显示字数",
	showReadingTime: "显示阅读时间",
	grid: "网格布局",
	masonry: "瀑布流布局",
	columnWidth: "网格最小列宽 (px)",
	coverFullWidth: "封面贴边",
	pagination: "分页配置",
	postsPerPage: "每页文章数",
	post: "文章页设置",
	rehypeCallouts: "提示框样式",
	theme: "主题",
	enablePythonMarkdownAdmonitions: "兼容 Python-Markdown admonition",
	showLastModified: "显示上次编辑时间",
	outdatedThreshold: "文章过期阈值 (天)",
	share: "显示分享按钮",
	postNavigation: "显示上一篇/下一篇导航",
	relatedPosts: "显示相关文章推荐",
	randomPosts: "显示随机文章推荐",
	generateOgImages: "生成 OpenGraph 图片",
	immersiveReading: "沉浸阅读",
	defaultOn: "进入文章页默认开启",
	tocEnabled: "显示目录栏",
	tocPosition: "目录栏位置",
	uid: "用户 UID",
	userId: "用户 ID",
	apiUrl: "API 地址",
	subjectBaseUrl: "条目详情基础 URL",
	categoryOrder: "分类排序",
	categories: "分类显示开关",
	anime: "动画",
	book: "书籍",
	music: "音乐",
	game: "游戏",
	real: "三次元",
	nsfw: "NSFW 处理",
	downloadCovers: "下载封面到本地",
	vnBaseUrl: "条目详情基础 URL",
	apiToken: "访问令牌",
	username: "用户名",
	clientId: "Client ID",
	animeBaseUrl: "动画详情基础 URL",
	mangaBaseUrl: "漫画详情基础 URL",
	imageOptimization: "图片优化",
	formats: "输出格式",
	quality: "压缩质量 (1-100)",
	noReferrerDomains: "不发送 Referrer 的域名",
	feed: "RSS / Atom 订阅",
	contentMode: "订阅内容模式",
};

const PATH_LABELS = {
	"site.navbar.title": "导航栏标题",
	"site.navbar.logo.type": "Logo 类型",
	"site.navbar.logo.value": "亮色模式 Logo（value）",
	"site.navbar.logo.valueDark": "深色模式 Logo（valueDark）",
	"site.navbar.logo.alt": "Logo 替代文本",
	"site.themeColor.hue": "主题色相 (0-360)",
	"site.themeColor.autoHue": "根据背景自动设置主题色相",
	"site.post.rehypeCallouts.theme": "提示框主题",
	"site.bangumi.subjectBaseUrl": "番组条目详情基础 URL",
	"site.vndb.vnBaseUrl": "VNDB 条目详情基础 URL",
	"site.mal.animeBaseUrl": "动画详情基础 URL",
	"site.mal.mangaBaseUrl": "漫画详情基础 URL",
	"site.favicon.*.src": "图标路径",
	"site.favicon.*.theme": "适用主题模式",
	"site.favicon.*.sizes": "图标尺寸（如 32x32）",
	"dynamic.items.*.content": "动态内容 (Markdown)",
	"dynamic.items.*.published": "发布日期",
	"projects.items.*.body": "项目正文 (Markdown)",
	"projects.items.*.image": "项目封面图",
	"projects.items.*.link.*.label": "按钮文字",
	"projects.items.*.link.*.value": "按钮链接",
	"gallery.albums.*.photos": "照片地址列表",
	"gallery.albums.*.id": "相册标识（目录名 / URL）",
	"gallery.albums.*.cover": "相册封面",
	"about.content": "关于页正文 (Markdown)",
};

const FIELD_HINTS = {
	"site.themeColor.hue":
		"可拖动 RGB 调色盘、取色器或滑块调整色相；关闭自动取色后使用此值",
	"site.themeColor.autoHue":
		"开启后前台与后台都会从当前壁纸提取主色并自动更新主题色相；关闭后使用下方手动色相",
	"site.lang": "部署环境变量 PUBLIC_SITE_LANG 可覆盖此项",
	"site.navbar.logo.value":
		"亮色模式使用的 Logo；深色模式可在 valueDark 单独设置，两者可使用不同文件",
	"site.navbar.logo.valueDark":
		"深色模式使用的 Logo；留空则与亮色模式共用 value",
	"site.favicon":
		"可分别配置 light / dark 主题图标；浏览器会按系统当前亮色/深色模式加载对应文件",
	"site.site_url": "只填协议、域名和端口，不要带路径",
	"site.post.generateOgImages":
		"开启后构建耗时明显增加；本地调试时可关闭，发布前再开启",
	"site.imageOptimization.formats":
		"仅对 src 目录内的图片生效；webp 构建更快，avif 体积更小",
	"site.bangumi.nsfw": "off 不过滤 / blur 模糊封面 / hide 隐藏条目",
	"site.vndb.apiToken": "仅 static 模式使用；不要把真实令牌提交到公开仓库",
	"site.feed.contentMode": "full 包含正文全文；summary 仅包含摘要",
	"dynamic.items.*.content":
		"动态正文，支持 Markdown 和图片语法 ![说明](图片地址)",
	"dynamic.items.*.published": "如 2026-12-22 或 ISO 日期，用于排序和显示",
	"projects.items.*.slug":
		"详情页 URL 为 /projects/<slug>/；留空会根据标题自动生成",
	"projects.items.*.image":
		"支持媒体库 /uploads/...、站点根路径或完整 URL，留空显示默认图标",
	"projects.items.*.body": "Markdown 正文，显示在项目详情页",
	"projects.items.*.status":
		"可选：planning / developing / published / archived",
	"gallery.albums.*.id":
		"唯一标识，也用于 URL /gallery/<id>/ 和 public/gallery/<id>/ 目录",
	"gallery.albums.*.photos":
		"每行一个图片地址，可填媒体库 /uploads/...、public 路径或完整 URL；也支持 public/gallery/<id>/ 目录",
	"gallery.albums.*.cover":
		"可选，留空取 photos 第一张或 public/gallery/<id>/cover.*",
	"gallery.albums.*.password": "留空则公开，填写后需输入密码查看相册",
	"booknav.groups.*.items":
		"图标可填 astro-icon 名称（如 fa7-brands:github）或图片地址；留空自动获取站点 favicon",
	"about.content": "支持 Markdown 语法，会显示在「关于我」页面",
};

const CHOICES = {
	"site.themeColor.defaultMode": ["light", "dark", "system"],
	"site.navbar.logo.type": ["icon", "image", "url"],
	"site.navbar.menuAlign": ["left", "center"],
	"site.navbar.navbarMode": ["static", "fixed", "dynamic"],
	"site.lang": ["zh_CN", "zh_TW", "en", "ja", "ru", "ko", "es"],
	"site.categoryStyle": ["pill", "rectangle"],
	"site.tagStyle": ["pill", "pill-gray", "rectangle"],
	"site.postListLayout.defaultMode": ["list", "grid"],
	"site.postListLayout.mobileDefaultMode": ["list", "grid"],
	"site.postListLayout.coverPosition": ["left", "right"],
	"site.postListLayout.tagsPosition": ["meta", "bottom"],
	"site.postListLayout.tagsBottomStyle": ["chip", "text"],
	"site.post.rehypeCallouts.theme": [
		"github",
		"obsidian",
		"vitepress",
		"docusaurus",
	],
	"site.post.immersiveReading.tocPosition": ["left", "right"],
	"site.imageOptimization.formats": ["avif", "webp", "both"],
	"site.feed.contentMode": ["full", "summary"],
	"site.bangumi.mode": ["static", "dynamic"],
	"site.bangumi.nsfw": ["off", "blur", "hide"],
	"site.vndb.mode": ["static", "dynamic"],
	"site.vndb.nsfw": ["off", "blur", "hide"],
	"site.mal.nsfw": ["off", "blur", "hide"],
	"projects.items.*.status": [
		"planning",
		"developing",
		"published",
		"archived",
		"",
	],
	"site.favicon.*.theme": ["", "light", "dark"],
	"wallpaper.mode": ["banner", "fullscreen", "overlay", "none"],
	"wallpaper.common.playerMode": ["order", "random"],
	"wallpaper.common.carousel.transitionEffect": [
		"fade",
		"zoom",
		"slide",
		"kenburns",
	],
	"wallpaper.banner.postInfo.mode": ["description", "meta"],
	"wallpaper.banner.navbar.transparentMode": ["semi", "semifull", "none"],
	"wallpaper.fullscreen.layout": ["classic", "hero"],
	"wallpaper.fullscreen.navbar.transparentMode": ["semi", "semifull", "none"],
	"comment.type": ["none", "twikoo", "waline", "artalk", "giscus", "disqus"],
	"announcement.type": ["info", "warning", "success", "error"],
	"comment.waline.login": ["enable", "force", "disable"],
	"music.mode": ["local", "meting"],
	"music.playMode": ["list", "one", "random"],
	"music.meting.server": ["netease", "tencent", "kugou", "xiami", "baidu"],
	"music.meting.type": ["song", "playlist", "album", "search", "artist"],
};

const CHOICE_LABELS = {
	light: "亮色",
	dark: "暗色",
	system: "跟随系统",
	icon: "Iconify 图标",
	image: "本地图片",
	url: "网络图片",
	banner: "横幅壁纸",
	fullscreen: "全屏壁纸",
	overlay: "透明覆盖",
	none: "不启用 / 无",
	order: "顺序播放",
	random: "随机",
	fade: "渐变",
	zoom: "缩放",
	slide: "滑动",
	kenburns: "Ken Burns",
	description: "显示描述",
	meta: "显示日期/字数",
	semi: "半透明",
	semifull: "动态透明",
	classic: "经典文档流",
	hero: "固定全屏首屏",
	twikoo: "Twikoo",
	waline: "Waline",
	artalk: "Artalk",
	giscus: "Giscus",
	disqus: "Disqus",
	enable: "允许",
	force: "强制登录",
	disable: "仅匿名",
	local: "本地音乐列表",
	meting: "Meting API",
	list: "列表循环",
	one: "单曲循环",
	netease: "网易云音乐",
	tencent: "QQ 音乐",
	kugou: "酷狗音乐",
	xiami: "虾米音乐",
	baidu: "百度音乐",
	song: "单曲",
	playlist: "歌单",
	album: "专辑",
	search: "搜索",
	artist: "艺术家",
	"": "不指定",
	zh_CN: "简体中文",
	zh_TW: "繁體中文",
	en: "English",
	ja: "日本語",
	ru: "Русский",
	ko: "한국어",
	es: "Español",
	planning: "规划中",
	developing: "开发中",
	published: "已发布",
	archived: "已归档",
	left: "左侧 / 左对齐",
	right: "右侧 / 右对齐",
	center: "居中",
	pill: "胶囊",
	"pill-gray": "中性灰胶囊",
	rectangle: "矩形",
	chip: "按钮样式",
	text: "纯文字",
	bottom: "卡片底部",
	github: "GitHub",
	obsidian: "Obsidian",
	vitepress: "VitePress",
	docusaurus: "Docusaurus",
	avif: "仅 AVIF",
	webp: "仅 WebP",
	both: "AVIF + WebP",
	full: "正文全文",
	summary: "仅摘要",
	off: "不过滤",
	blur: "模糊封面",
	hide: "隐藏条目",
	static: "静态",
	info: "信息",
	warning: "警告",
	success: "成功",
	error: "错误",
};

const CHOICE_LABELS_BY_PATH = {
	"site.postListLayout.defaultMode": {
		list: "列表布局",
		grid: "网格布局",
	},
	"site.postListLayout.mobileDefaultMode": {
		list: "列表布局",
		grid: "网格布局",
	},
	"site.navbar.navbarMode": {
		static: "随页面滚动消失",
		fixed: "固定在顶部常显",
		dynamic: "下滑隐藏 / 上滑显示",
	},
	"site.postListLayout.tagsPosition": {
		meta: "标题下方元数据",
		bottom: "卡片底部",
	},
	"site.bangumi.mode": {
		static: "构建时获取",
		dynamic: "浏览器实时获取",
	},
	"site.vndb.mode": {
		static: "构建时获取",
		dynamic: "浏览器实时获取",
	},
	"site.categoryStyle": {
		pill: "胶囊",
		rectangle: "矩形（圆角更小）",
	},
	"site.tagStyle": {
		pill: "主题色胶囊",
		"pill-gray": "中性灰胶囊",
		rectangle: "主题色矩形",
	},
	"music.mode": {
		local: "本地音乐列表",
		meting: "Meting API",
	},
};

function choicesForPath(pathKey) {
	if (CHOICES[pathKey]) return CHOICES[pathKey];
	const wildcard = pathKey.replace(/\.\d+\./g, ".*.").replace(/\.\d+$/, ".*");
	return CHOICES[wildcard] || null;
}

function choiceLabelFor(pathKey, option) {
	const wildcardPath = pathKey
		.replace(/\.\d+\./g, ".*.")
		.replace(/\.\d+$/, ".*");
	const labelsPath =
		CHOICE_LABELS_BY_PATH[pathKey] || CHOICE_LABELS_BY_PATH[wildcardPath];
	return labelsPath?.[option] ?? CHOICE_LABELS[option] ?? option;
}

const UPLOAD_KEYS = new Set([
	"avatar",
	"imgurl",
	"qrCode",
	"cover",
	"image",
	"playerUrl",
	"value",
	"valueDark",
	"src",
	"desktop",
	"mobile",
]);

function isUploadField(keyName, path) {
	if (UPLOAD_KEYS.has(keyName)) return true;
	if (keyName === "url" && path.includes("playlist")) return true;
	return false;
}

const state = {
	me: null,
	csrf: null,
	user: null,
	settings: {},
	posts: [],
	media: [],
	mediaSubTab: "assets",
	uploadPreset: "auto",
	assetGroup: "all",
	assetTheme: "all",
	uploadKind: "all",
	assets: null,
	assetsLoading: false,
	assetEpoch: Date.now(),
	sync: null,
	syncModal: null,
	previewModal: null,
	previewKeyHandler: null,
	tab: "posts",
	dirty: false,
	settingsDraft: {},
	postMode: null,
	postLoading: false,
	currentPost: null,
	postDraft: null,
	postQuery: "",
	postStatus: "all",
	postCategory: "all",
	ui: null,
};

if (!state.csrf) state.csrf = null;

function isPlainObject(value) {
	return value !== null && typeof value === "object" && !Array.isArray(value);
}

function el(tag, props = {}, ...children) {
	const node = document.createElement(tag);
	for (const [key, value] of Object.entries(props || {})) {
		if (value === undefined || value === null || value === false) continue;
		if (key === "class") node.className = value;
		else if (key === "text") node.textContent = value;
		else if (key === "dataset") Object.assign(node.dataset, value);
		else if (key === "on") {
			for (const [event, handler] of Object.entries(value)) {
				node.addEventListener(event, handler);
			}
		} else if (
			key === "checked" ||
			key === "disabled" ||
			key === "readOnly" ||
			key === "selected"
		) {
			node[key] = Boolean(value);
		} else if (key === "value") {
			node.value = value;
		} else if (value === true) {
			node.setAttribute(key, "");
		} else if (value !== false) {
			node.setAttribute(key, String(value));
		}
	}
	for (const child of children.flat(Number.POSITIVE_INFINITY)) {
		if (child === undefined || child === null || child === false) continue;
		node.append(
			child instanceof Node ? child : document.createTextNode(String(child)),
		);
	}
	return node;
}

async function api(path, options = {}) {
	const headers = { Accept: "application/json", ...(options.headers || {}) };
	let body;
	if (options.body !== undefined) {
		headers["Content-Type"] = "application/json";
		body = JSON.stringify(options.body);
	}
	if (state.csrf && (options.method || "GET") !== "GET") {
		headers["X-CSRF-Token"] = state.csrf;
	}
	const response = await fetch(path, {
		method: options.method || "GET",
		headers,
		body,
		credentials: "same-origin",
	});
	const text = await response.text();
	let data = null;
	if (text) {
		try {
			data = JSON.parse(text);
		} catch {
			data = { raw: text };
		}
	}
	if (!response.ok) {
		const error = new Error(data?.error || `请求失败 (${response.status})`);
		error.status = response.status;
		error.data = data;
		throw error;
	}
	return data;
}

function toast(message, kind = "ok", duration = 4200, action = null) {
	let host = document.querySelector(".toasts");
	if (!host) {
		host = el("div", { class: "toasts" });
		document.body.append(host);
	}
	const node = el("div", { class: `toast ${kind}` });
	node.append(el("span", { text: message }));
	if (action?.label && typeof action.onClick === "function") {
		node.append(
			el("button", {
				type: "button",
				class: "toast-action",
				text: action.label,
				on: {
					click: () => {
						node.remove();
						action.onClick();
					},
				},
			}),
		);
	}
	host.append(node);
	setTimeout(() => node.remove(), duration);
}

function updateSyncUI() {
	if (!state.ui || !state.sync) return;
	const badge = state.ui.syncBadge;
	badge.classList.remove("ok", "pending", "error");
	const syncText = badge.querySelector(".sync-text");
	const pending = state.sync.pending || 0;
	const lastSync = state.sync.lastSync;
	if (pending > 0) {
		badge.classList.add(state.sync.lastError ? "error" : "pending");
		syncText.textContent = state.sync.lastError
			? `${pending} 项同步失败`
			: `${pending} 项待同步`;
		badge.title = state.sync.lastError
			? `${state.sync.lastError}（点击查看同步列表）`
			: "点击查看待同步列表";
	} else if (lastSync) {
		badge.classList.add("ok");
		syncText.textContent = lastSync.sha
			? `已同步 · ${lastSync.sha.slice(0, 7)}`
			: "已保存（本地）";
		badge.title = lastSync.at
			? `${lastSync.message || ""} · ${new Date(lastSync.at).toLocaleString()}`
			: "";
	} else {
		syncText.textContent =
			state.sync.mode === "local" ? "本地模式" : "尚未同步";
		badge.title = "点击查看待同步列表";
	}
}

function applySyncResult(result, options = {}) {
	if (!result) return;
	if (state.sync) {
		if (typeof result.pending === "number") state.sync.pending = result.pending;
		if (result.lastSync) state.sync.lastSync = result.lastSync;
		if (result.ok === false) state.sync.lastError = result.error || "同步失败";
		else delete state.sync.lastError;
	}
	updateSyncUI();
	if (result.ok === false) {
		toast(
			`已保存到后台，但同步 GitHub 失败：${result.error || "未知错误"}`,
			"warn",
			6500,
		);
	} else if (result.queued && !options.silentSuccess) {
		toast(
			`已加入同步列表（共 ${result.pending ?? state.sync?.pending ?? 0} 项），点击「立即同步」后才会推送`,
			"warn",
			4200,
		);
	}
}

function updateNavCounts() {
	if (!state.ui) return;
	const counts = {
		posts: state.posts.length,
		media: state.media.length + (state.assets?.length ?? 0),
	};
	for (const [id, node] of state.ui.navCounts) {
		node.textContent = String(counts[id] ?? 0);
	}
}

// ── Login / Bootstrap ─────────────────────────────────

function renderLogin(me) {
	const card = el("div", { class: "login-card" });
	const brandMark = el(
		"div",
		{ class: "login-brand" },
		el("img", {
			src: "/brand-logo-light.png",
			alt: "春丘",
			class: "login-logo login-logo-light",
		}),
		el("img", {
			src: "/brand-logo-dark.png",
			alt: "春丘",
			class: "login-logo login-logo-dark",
		}),
	);
	card.append(
		brandMark,
		el("h1", { text: "JayhaShf 管理后台" }),
		el("p", {
			text: "Firefly 博客管理后台 · 登录后可以管理文章、壁纸、站点配置和媒体文件。",
		}),
	);
	if (me.oauthConfigured) {
		card.append(
			el(
				"a",
				{
					class: "btn primary",
					href: "/auth/github",
					style: "width:100%;justify-content:center",
				},
				"使用 GitHub 登录",
			),
		);
	} else {
		card.append(
			el("p", {
				class: "small",
				text: "尚未配置 GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET，GitHub 登录暂不可用。",
			}),
		);
	}
	if (me.devLoginEnabled) {
		card.append(
			el(
				"p",
				{ class: "small", style: "margin-top:14px" },
				"本地开发模式已启用：",
				el("a", { href: "/auth/dev" }, "免 OAuth 登录"),
			),
		);
	}
	appEl.replaceChildren(
		el(
			"div",
			{ class: "center-screen" },
			card,
			el("p", {
				class: "small muted",
				style: "position:fixed;bottom:16px;left:0;right:0;text-align:center",
				text: "仅管理员 GitHub 账号可以登录",
			}),
		),
	);
}

const ADMIN_HUE_BINS = 36;
const adminAutoHueCache = new Map();
const adminAutoHuePending = new Map();

function adminDominantHueFromPixels(data) {
	const bins = new Float64Array(ADMIN_HUE_BINS);
	let totalWeight = 0;
	for (let i = 0; i < data.length; i += 4) {
		const alpha = data[i + 3] / 255;
		if (alpha < 0.5) continue;
		const r = data[i] / 255;
		const g = data[i + 1] / 255;
		const b = data[i + 2] / 255;
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		const delta = max - min;
		if (delta < 0.06) continue;
		const lightness = (max + min) / 2;
		if (lightness < 0.08 || lightness > 0.92) continue;
		const saturation = delta / (1 - Math.abs(2 * lightness - 1) || 1);
		if (saturation < 0.12) continue;
		let hue;
		if (max === r) {
			hue = ((g - b) / delta) % 6;
		} else if (max === g) {
			hue = (b - r) / delta + 2;
		} else {
			hue = (r - g) / delta + 4;
		}
		hue = (hue * 60 + 360) % 360;
		const weight =
			saturation *
			(0.35 + saturation) *
			(1 - Math.min(0.75, Math.abs(lightness - 0.55)));
		const bin = Math.floor(hue / 10) % ADMIN_HUE_BINS;
		bins[bin] += weight;
		totalWeight += weight;
	}
	if (totalWeight <= 0.05) return null;
	let bestBin = 0;
	for (let i = 1; i < ADMIN_HUE_BINS; i++) {
		if (bins[i] > bins[bestBin]) bestBin = i;
	}
	let sinSum = 0;
	let cosSum = 0;
	for (let offset = -2; offset <= 2; offset++) {
		const bin = (bestBin + offset + ADMIN_HUE_BINS) % ADMIN_HUE_BINS;
		const weight = bins[bin];
		if (weight <= 0) continue;
		const angle = (((bin + 0.5) * 10) / 180) * Math.PI;
		sinSum += Math.sin(angle) * weight;
		cosSum += Math.cos(angle) * weight;
	}
	if (sinSum === 0 && cosSum === 0) return null;
	return (
		Math.round(((Math.atan2(sinSum, cosSum) * 180) / Math.PI + 360) % 360) % 360
	);
}

function adminExtractHueFromImage(image) {
	if (!image.naturalWidth || !image.naturalHeight) return null;
	const size = 48;
	const canvas = document.createElement("canvas");
	canvas.width = size;
	canvas.height = size;
	const context = canvas.getContext("2d", { willReadFrequently: true });
	if (!context) return null;
	context.drawImage(image, 0, 0, size, size);
	return adminDominantHueFromPixels(
		context.getImageData(0, 0, size, size).data,
	);
}

function computeAdminImageHue(src) {
	if (adminAutoHuePending.has(src)) {
		return adminAutoHuePending.get(src);
	}
	const promise = new Promise((resolve) => {
		const image = new Image();
		if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
			image.crossOrigin = "anonymous";
		}
		let settled = false;
		let timer = 0;
		const finish = (hue) => {
			if (settled) return;
			settled = true;
			if (timer) window.clearTimeout(timer);
			adminAutoHuePending.delete(src);
			adminAutoHueCache.set(src, hue);
			resolve(hue);
		};
		timer = window.setTimeout(() => finish(null), 6000);
		image.onload = () => {
			try {
				finish(adminExtractHueFromImage(image));
			} catch {
				finish(null);
			}
		};
		image.onerror = () => finish(null);
		image.src = src;
	});
	adminAutoHuePending.set(src, promise);
	return promise;
}

function adminActiveThemeSettings() {
	const site =
		state.tab === "site" && state.settingsDraft.site
			? state.settingsDraft.site
			: state.settings?.site || {};
	const wallpaper =
		state.tab === "wallpaper" && state.settingsDraft.wallpaper
			? state.settingsDraft.wallpaper
			: state.settings?.wallpaper || {};
	return { site, wallpaper };
}

function adminWallpaperPreviewSource(wallpaper) {
	if (!wallpaper || wallpaper.mode === "none") return null;
	const src = wallpaper.src;
	const groups = [];
	if (typeof src === "string" || Array.isArray(src)) {
		groups.push(src);
	} else if (src && typeof src === "object") {
		groups.push(src.desktop, src.mobile);
	}
	for (const group of groups) {
		const items = Array.isArray(group) ? group : [group];
		for (const item of items) {
			if (typeof item !== "string" || !item) continue;
			const mapped =
				previewSrc(item) || (/^https?:\/\//i.test(item) ? item : null);
			if (mapped) return { key: item, src: mapped };
		}
	}
	return null;
}

function applyAdminAutoHueResult(sourceSrc, hue) {
	const active = adminActiveThemeSettings();
	if (active.site?.themeColor?.autoHue !== false) {
		const activeSource = adminWallpaperPreviewSource(active.wallpaper);
		if (activeSource?.src === sourceSrc) applyAdminTheme();
	}
	for (const surface of document.querySelectorAll(".preview-surface")) {
		if (
			surface.dataset.autoHue !== "0" &&
			surface.dataset.hueSource === sourceSrc
		) {
			surface.style.setProperty("--theme-hue", String(hue));
		}
	}
}

function applyAdminTheme() {
	const { site, wallpaper } = adminActiveThemeSettings();
	const themeColor = site?.themeColor || {};
	const hue = previewHue(site, wallpaper);
	const root = document.documentElement;
	root.style.setProperty(
		"--theme-hue",
		String(Number.isFinite(hue) ? hue : 165),
	);
	const mode = themeColor.defaultMode || "system";
	const prefersDark =
		typeof window.matchMedia === "function" &&
		window.matchMedia("(prefers-color-scheme: dark)").matches;
	root.dataset.theme =
		mode === "dark" || (mode === "system" && prefersDark) ? "dark" : "light";
}

async function loadBootstrap() {
	const data = await api("/api/bootstrap");
	state.csrf = data.csrfToken;
	state.user = data.user;
	state.settings = data.settings;
	state.posts = data.posts;
	state.media = data.media;
	state.sync = data.sync;
	applyAdminTheme();
}

function renderAppShell() {
	const navButtons = new Map();
	const navCounts = new Map();
	const nav = el("nav", { class: "nav" });
	let currentGroup = null;
	for (const tab of TABS) {
		if (tab.group !== currentGroup) {
			currentGroup = tab.group;
			nav.append(el("div", { class: "nav-group-title", text: currentGroup }));
		}
		let countNode = null;
		if (tab.id === "posts" || tab.id === "media") {
			countNode = el("span", { class: "count", text: "0" });
			navCounts.set(tab.id, countNode);
		}
		const btn = el(
			"button",
			{
				type: "button",
				class: state.tab === tab.id ? "active" : "",
				on: { click: () => switchTab(tab.id) },
			},
			el("span", { text: tab.label }),
			countNode,
		);
		navButtons.set(tab.id, btn);
		nav.append(btn);
	}
	const syncBadge = el(
		"button",
		{
			type: "button",
			class: "sync-pill",
			on: { click: openSyncModal },
		},
		el("span", { class: "dot" }),
		el("span", { class: "sync-text", text: "加载中" }),
	);
	const syncBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "立即同步",
		on: { click: syncNow },
	});
	const syncHelpText =
		"保存后先加入同步列表，点击「立即同步」后才会提交到 GitHub 并重新构建。";
	const syncHelp = el(
		"div",
		{ class: "sync-help-wrap" },
		el("button", {
			type: "button",
			class: "sync-help",
			text: "?",
			"aria-label": "同步说明",
			title: syncHelpText,
		}),
		el("div", { class: "sync-help-pop", role: "tooltip", text: syncHelpText }),
	);
	const pageTitle = el("h1", { text: "" });
	const content = el("div", { class: "content" });
	const topbar = el(
		"header",
		{ class: "topbar" },
		pageTitle,
		el(
			"div",
			{ class: "topbar-actions" },
			syncBadge,
			syncBtn,
			syncHelp,
			el("span", { class: "user-chip", text: `@${state.user.login}` }),
			el("button", {
				type: "button",
				class: "btn small",
				text: "退出",
				on: { click: logout },
			}),
		),
	);
	const sidebar = el(
		"aside",
		{ class: "sidebar" },
		el(
			"div",
			{ class: "brand" },
			el(
				"div",
				{ class: "brand-mark" },
				el("img", {
					src: "/brand-logo-light.png",
					alt: "春丘",
					class: "brand-logo brand-logo-light",
				}),
				el("img", {
					src: "/brand-logo-dark.png",
					alt: "春丘",
					class: "brand-logo brand-logo-dark",
				}),
			),
			el(
				"div",
				{ class: "brand-copy" },
				el("div", { class: "brand-title", text: "JayhaShf 管理后台" }),
				el("div", { class: "brand-sub", text: "Firefly · 内容与配置" }),
			),
		),
		nav,
	);
	appEl.replaceChildren(
		el(
			"div",
			{ class: "shell" },
			sidebar,
			el("main", { class: "main" }, topbar, content),
		),
	);
	state.ui = { navButtons, navCounts, syncBadge, syncBtn, pageTitle, content };
	updateSyncUI();
	updateNavCounts();
	renderContent();
}

async function init() {
	try {
		const me = await api("/api/me");
		state.me = me;
		if (!me.authenticated) {
			renderLogin(me);
			return;
		}
		await loadBootstrap();
		renderAppShell();
	} catch (error) {
		appEl.replaceChildren(
			el(
				"div",
				{ class: "center-screen" },
				el(
					"div",
					{ class: "login-card" },
					el("h1", { text: "加载失败" }),
					el("p", { text: error.message }),
				),
			),
		);
	}
}

async function logout() {
	try {
		await fetch("/auth/logout", { method: "POST", credentials: "same-origin" });
	} finally {
		window.location.reload();
	}
}

function closeSyncModal() {
	if (state.syncModal) {
		state.syncModal.remove();
		state.syncModal = null;
	}
}

async function openSyncModal() {
	closeSyncModal();
	const dialog = el("div", {
		class: "crop-dialog sync-dialog",
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "同步列表",
	});
	const modal = el("div", { class: "crop-modal sync-modal" }, dialog);
	modal.addEventListener("click", (event) => {
		if (event.target === modal) closeSyncModal();
	});
	const closeBtn = el("button", {
		type: "button",
		class: "btn",
		text: "关闭",
		on: { click: closeSyncModal },
	});
	const syncBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "立即同步",
		disabled: true,
		on: {
			click: () => {
				closeSyncModal();
				syncNow();
			},
		},
	});
	const body = el(
		"div",
		{ class: "sync-list" },
		el("div", { class: "loading-inline", text: "正在读取同步列表…" }),
	);
	dialog.append(
		el(
			"div",
			{ class: "crop-head" },
			el("h3", { text: "同步列表" }),
			el("span", {
				class: "muted small",
				text: "保存后的修改会先进入这里，手动同步后才会提交",
			}),
		),
		body,
		el(
			"div",
			{ class: "crop-footer" },
			el("span", {
				class: "muted small",
				text: "只有点击「立即同步」才会提交到 GitHub；撤回删除的记录也会进入同步列表。",
			}),
			el("div", { class: "actions" }, closeBtn, syncBtn),
		),
	);
	document.body.append(modal);
	state.syncModal = modal;
	try {
		const data = await api("/api/sync/pending");
		if (state.sync) {
			if (typeof data.pending === "number") state.sync.pending = data.pending;
			if (data.lastSync) state.sync.lastSync = data.lastSync;
			updateSyncUI();
		}
		let conflicts = [];
		let conflictError = "";
		if (data.items?.length) {
			try {
				const conflictData = await api("/api/sync/conflicts");
				conflicts = conflictData.conflicts || [];
			} catch (error) {
				conflictError = error.message;
			}
		}
		body.replaceChildren();
		if (!data.items?.length) {
			body.append(el("div", { class: "empty-state", text: "同步列表为空。" }));
			return;
		}
		syncBtn.disabled = false;
		syncBtn.textContent = `立即同步（${data.items.length}）`;
		if (conflicts.length || conflictError) {
			const conflictBox = el("div", { class: "sync-conflict" });
			conflictBox.append(
				el("div", {
					class: "sync-item-title",
					text: "检测到远端文件已被外部修改，同步已暂停",
				}),
				el("div", {
					class: "muted small",
					text: "请选择拉取远端版本（放弃冲突路径的本地改动），或保留本地改动并刷新基线后重新同步。",
				}),
			);
			if (conflictError) {
				conflictBox.append(
					el("div", {
						class: "sync-item-path",
						text: `读取冲突失败：${conflictError}`,
					}),
				);
			}
			if (conflicts.length) {
				const shortSha = (value) =>
					value ? String(value).slice(0, 7) : "不存在";
				const details = el("details", { class: "sync-conflict-details" });
				details.append(
					el("summary", { text: `查看冲突详情（${conflicts.length} 个文件）` }),
				);
				for (const item of conflicts) {
					details.append(
						el(
							"div",
							{ class: "sync-conflict-item" },
							el("div", { class: "sync-item-path", text: item.path }),
							el("div", {
								class: "muted small",
								text: `本地基线: ${shortSha(item.baseline)} · 远端版本: ${shortSha(item.remote)}`,
							}),
						),
					);
				}
				conflictBox.append(
					details,
					el(
						"div",
						{ class: "actions sync-conflict-actions" },
						el("button", {
							type: "button",
							class: "btn",
							text: "重新检测",
							on: { click: () => openSyncModal() },
						}),
						el("button", {
							type: "button",
							class: "btn",
							text: "拉取远端（放弃本地改动）",
							on: { click: () => resolveSyncConflict("use_remote") },
						}),
						el("button", {
							type: "button",
							class: "btn",
							text: "保留本地并刷新基线",
							on: { click: () => resolveSyncConflict("use_local") },
						}),
					),
				);
			}
			body.append(conflictBox);
		}
		for (const item of data.items) {
			const isDelete = item.action === "delete";
			body.append(
				el(
					"div",
					{ class: "sync-item" },
					el(
						"div",
						{ class: "sync-item-main" },
						el("div", {
							class: "sync-item-title",
							text: item.message || item.path,
						}),
						el("div", { class: "sync-item-path", text: item.path }),
					),
					el(
						"div",
						{ class: "post-meta" },
						el("span", {
							class: `badge ${isDelete ? "red" : ""}`.trim(),
							text: isDelete ? "删除" : "新增 / 修改",
						}),
						item.size !== null && item.size !== undefined
							? el("span", { text: formatBytes(item.size) })
							: null,
						item.createdAt
							? el("span", {
									text: new Date(item.createdAt).toLocaleString(),
								})
							: null,
					),
				),
			);
		}
	} catch (error) {
		body.replaceChildren(
			el("div", {
				class: "empty-state",
				text: `读取同步列表失败：${error.message}`,
			}),
		);
	}
}

async function resolveSyncConflict(strategy) {
	const isRemote = strategy === "use_remote";
	const confirmed = window.confirm(
		isRemote
			? "将拉取远端文件并放弃冲突路径的本地待同步改动，确定继续？"
			: "将保留本地改动并刷新基线，下次同步会使用本地版本覆盖远端文件，确定继续？",
	);
	if (!confirmed) return;
	try {
		const result = await api("/api/sync/resolve", {
			method: "POST",
			body: { strategy },
		});
		closeSyncModal();
		if (state.sync) {
			if (typeof result.pending === "number")
				state.sync.pending = result.pending;
			delete state.sync.lastError;
		}
		if (isRemote && result.reloadRequired) {
			await loadBootstrap();
			renderAppShell();
			toast(
				`已拉取远端版本，解决 ${result.resolved?.length || 0} 个同步冲突`,
				"ok",
				4200,
			);
		} else {
			updateSyncUI();
			toast(
				`已刷新 ${result.resolved?.length || 0} 个文件的同步基线`,
				"ok",
				4200,
			);
			await openSyncModal();
		}
	} catch (error) {
		toast(`解决冲突失败：${error.message}`, "error", 6500);
		if (error.status === 409 || error.status === 422) await openSyncModal();
	}
}

async function refreshAfterSync() {
	state.assetEpoch = Date.now();
	try {
		const mediaResult = await api("/api/media");
		state.media = mediaResult.media || [];
	} catch {
		// keep existing media list
	}
	state.assets = null;
	updateNavCounts();
	if (state.tab === "media" && !state.dirty) renderContent();
}

async function syncNow() {
	if (!state.ui) return;
	closeSyncModal();
	state.ui.syncBtn.disabled = true;
	try {
		const response = await fetch("/api/sync", {
			method: "POST",
			headers: { "X-CSRF-Token": state.csrf },
			credentials: "same-origin",
		});
		const data = await response.json().catch(() => ({}));
		if (!response.ok || data.ok === false) {
			applySyncResult({
				ok: false,
				pending: data.pending ?? state.sync?.pending ?? 0,
				error: data.error || `同步失败 (${response.status})`,
				conflict: Boolean(data.conflict),
				timeout: Boolean(data.timeout),
				code: data.code || null,
				lastSync: data.lastSync,
			});
			if (data.conflict) await openSyncModal();
		} else {
			if (state.sync) {
				state.sync.pending = data.pending ?? 0;
				if (data.lastSync) state.sync.lastSync = data.lastSync;
				delete state.sync.lastError;
			}
			updateSyncUI();
			await refreshAfterSync();
			toast(
				data.synced
					? state.sync?.mode === "local"
						? "同步成功，已写入本地仓库"
						: "同步成功，已提交到 GitHub"
					: "同步列表为空，没有需要同步的内容",
				"ok",
				2800,
			);
		}
	} catch (error) {
		toast(`同步请求失败：${error.message}`, "error", 6000);
	} finally {
		if (state.ui) state.ui.syncBtn.disabled = false;
		updateSyncUI();
	}
}

async function performUndo(token) {
	if (!token) return;
	try {
		const result = await api("/api/undo", {
			method: "POST",
			body: { token },
		});
		applySyncResult(result.sync, { silentSuccess: true });
		if (result.kind === "post") {
			state.posts = (await api("/api/posts")).posts;
			updateNavCounts();
			if (state.tab === "posts" && !state.postMode) renderContent();
			toast("已撤回删除，文章已恢复并加入同步列表", "ok", 3200);
		} else if (result.kind === "media") {
			const data = await api("/api/media");
			state.media = data.media || [];
			updateNavCounts();
			if (state.tab === "media") renderContent();
			toast("已撤回删除，文件已恢复并加入同步列表", "ok", 3200);
		} else if (result.kind === "asset") {
			const data = await api("/api/assets");
			state.assets = data.assets || [];
			state.assetEpoch = Date.now();
			updateNavCounts();
			if (state.tab === "media" && state.mediaSubTab === "assets") {
				renderContent();
			}
			toast("已撤回删除，资源已恢复并加入同步列表", "ok", 3200);
		}
	} catch (error) {
		toast(error.message, "error", 6000);
	}
}

// ── Navigation / rendering ────────────────────────────

function switchTab(tabId) {
	if (state.tab === tabId) return;
	if (state.dirty && !window.confirm("当前页面有未保存的修改，确定离开？"))
		return;
	state.dirty = false;
	state.tab = tabId;
	state.postMode = null;
	state.currentPost = null;
	state.postDraft = null;
	state.postLoading = false;
	state.settingsDraft = {};
	renderContent();
}

function renderContent() {
	if (!state.ui) return;
	const tab = TABS.find((item) => item.id === state.tab);
	state.ui.pageTitle.textContent = tab?.label || "";
	for (const [id, button] of state.ui.navButtons) {
		button.classList.toggle("active", id === state.tab);
	}
	const content = state.ui.content;
	content.classList.toggle(
		"content-wide",
		state.tab === "posts" && Boolean(state.postMode),
	);
	content.replaceChildren();
	if (state.tab === "posts") content.append(renderPosts());
	else if (state.tab === "media") content.append(renderMedia());
	else if (state.tab === "footer") content.append(renderFooterEditor());
	else content.append(renderSettingsEditor(state.tab));
	updateNavCounts();
}

function pathKeyOf(path) {
	return path.map((item) => String(item)).join(".");
}

function labelFor(key, path = null) {
	if (Array.isArray(path)) {
		const pathKey = pathKeyOf(path);
		const wildcardPath = pathKey
			.replace(/\.\d+\./g, ".*.")
			.replace(/\.\d+$/, ".*");
		if (PATH_LABELS[pathKey]) return PATH_LABELS[pathKey];
		if (PATH_LABELS[wildcardPath]) return PATH_LABELS[wildcardPath];
	}
	return FIELD_LABELS[key] || key;
}

function fieldHintFor(path) {
	return FIELD_HINTS[pathKeyOf(path)] || null;
}

const SETTING_SECTIONS = {
	dynamic: [
		{ title: "页面信息", keys: ["title", "description"] },
		{ title: "动态列表", keys: ["items"] },
	],
	projects: [
		{ title: "页面信息", keys: ["title", "description"] },
		{ title: "项目列表", keys: ["items"] },
	],
	gallery: [
		{ title: "页面信息", keys: ["title", "description", "columnWidth"] },
		{ title: "相册列表", keys: ["albums"] },
	],
	booknav: [
		{ title: "页面信息", keys: ["title", "description", "favicon"] },
		{ title: "书签分组", keys: ["groups"] },
	],
	about: [
		{ title: "页面信息", keys: ["title", "description"] },
		{ title: "页面正文", keys: ["content"] },
	],
	site: [
		{
			title: "基础信息",
			keys: [
				"title",
				"subtitle",
				"description",
				"keywords",
				"site_url",
				"siteStartDate",
				"timezone",
				"lang",
			],
		},
		{
			title: "主题与基础布局",
			keys: [
				"themeColor",
				"pageWidth",
				"card",
				"categoryBar",
				"categoryStyle",
				"tagStyle",
				"foldArticle",
			],
		},
		{ title: "导航栏与站点图标", keys: ["navbar", "favicon"] },
		{ title: "页面开关", keys: ["pages"] },
		{ title: "文章列表与分页", keys: ["postListLayout", "pagination"] },
		{ title: "文章页面", keys: ["post"] },
		{ title: "图片优化与订阅", keys: ["imageOptimization", "feed"] },
		{ title: "第三方页面集成", keys: ["bilibili", "bangumi", "vndb", "mal"] },
	],
	wallpaper: [
		{ title: "壁纸源与模式", keys: ["mode", "playerEnable", "src"] },
		{ title: "通用设置", keys: ["common"] },
		{ title: "横幅模式", keys: ["banner"] },
		{ title: "全屏透明覆盖模式", keys: ["overlay"] },
		{ title: "全屏壁纸模式", keys: ["fullscreen"] },
	],
	announcement: [
		{
			title: "公告内容",
			keys: ["title", "content", "icon", "type", "closable"],
		},
		{ title: "跳转链接", keys: ["link"] },
	],
	profile: [
		{ title: "基本资料", keys: ["avatar", "name", "bio"] },
		{ title: "社交链接", keys: ["links"] },
	],
	friends: [
		{ title: "页面设置", keys: ["page"] },
		{ title: "友链列表", keys: ["friends"] },
	],
	sponsor: [
		{
			title: "展示设置",
			keys: [
				"title",
				"description",
				"usage",
				"showSponsorsList",
				"showComment",
				"showButtonInPost",
			],
		},
		{ title: "打赏方式", keys: ["methods"] },
		{ title: "打赏者列表", keys: ["sponsors"] },
	],
	comment: [
		{ title: "评论系统", keys: ["type"] },
		{
			title: "平台配置",
			keys: ["twikoo", "waline", "artalk", "giscus", "disqus"],
		},
	],
	music: [
		{
			title: "播放器设置",
			keys: [
				"showInNavbar",
				"showInSidebar",
				"mode",
				"volume",
				"playMode",
				"showLyrics",
				"showFloatingLyrics",
			],
		},
		{ title: "Meting API", keys: ["meting"] },
		{ title: "本地音乐", keys: ["local"] },
	],
};

// ── Generic JSON settings editor ─────────────────────

function markDirty() {
	state.dirty = true;
}

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|avif|gif|svg|ico|bmp)$/i;

function fileExtensionOf(value) {
	const clean = String(value).split(/[?#]/)[0].toLowerCase();
	const slash = clean.lastIndexOf("/");
	const dot = clean.lastIndexOf(".");
	return dot > slash ? clean.slice(dot) : "";
}

function previewSrc(value) {
	if (typeof value !== "string" || !value) return null;
	if (value.startsWith("/uploads/")) {
		if (!IMAGE_EXT_RE.test(fileExtensionOf(value))) return null;
		return `/api/media/file?name=${encodeURIComponent(value.slice("/uploads/".length))}&v=${state.assetEpoch}`;
	}
	if (/^https?:\/\//i.test(value)) {
		const ext = fileExtensionOf(value);
		if (ext && !IMAGE_EXT_RE.test(ext)) return null;
		return value;
	}
	if (/^data:image\//i.test(value)) return value;
	if (value.startsWith("#") || !IMAGE_EXT_RE.test(fileExtensionOf(value))) {
		return null;
	}
	return `/api/asset?ref=${encodeURIComponent(value)}&v=${state.assetEpoch}`;
}

async function readFileBase64(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			const result = String(reader.result || "");
			resolve(
				result.includes(",") ? result.slice(result.indexOf(",") + 1) : result,
			);
		};
		reader.onerror = () => reject(new Error("读取文件失败"));
		reader.readAsDataURL(file);
	});
}

const CROP_MIME_BY_EXT = {
	".png": "image/png",
	".jpg": "image/jpeg",
	".jpeg": "image/jpeg",
	".webp": "image/webp",
	".avif": "image/avif",
};

const EXT_BY_CROP_MIME = {
	"image/png": ".png",
	"image/jpeg": ".jpg",
	"image/webp": ".webp",
	"image/avif": ".avif",
};

const IMAGE_UPLOAD_MAX_DIMENSION = 2000;
const IMAGE_UPLOAD_QUALITY = 0.86;

const IMAGE_OPTIMIZATION_PROFILES = {
	generic: {
		label: "通用图片",
		format: "webp",
		maxWidth: 2000,
		maxHeight: 2000,
		quality: 0.86,
	},
	articleCover: {
		label: "文章封面",
		format: "webp",
		maxWidth: 1600,
		maxHeight: 1200,
		quality: 0.84,
	},
	articleContent: {
		label: "文章配图",
		format: "webp",
		maxWidth: 1600,
		maxHeight: 1600,
		quality: 0.82,
	},
	avatar: {
		label: "头像",
		format: "webp",
		maxWidth: 512,
		maxHeight: 512,
		quality: 0.82,
		defaultRatio: 1,
	},
	logo: {
		label: "Logo",
		format: "webp",
		maxWidth: 1024,
		maxHeight: 512,
		quality: 0.88,
	},
	wallpaperDesktop: {
		label: "桌面壁纸",
		format: "webp",
		maxWidth: 2560,
		maxHeight: 1600,
		quality: 0.8,
	},
	wallpaperMobile: {
		label: "移动壁纸",
		format: "webp",
		maxWidth: 1280,
		maxHeight: 1920,
		quality: 0.78,
	},
	musicCover: {
		label: "音乐封面",
		format: "webp",
		maxWidth: 512,
		maxHeight: 512,
		quality: 0.82,
		defaultRatio: 1,
	},
	sponsorQr: {
		label: "收款码",
		format: "png",
		maxWidth: 640,
		maxHeight: 640,
		quality: 1,
		defaultRatio: 1,
	},
	sponsorAvatar: {
		label: "打赏者头像",
		format: "webp",
		maxWidth: 256,
		maxHeight: 256,
		quality: 0.8,
		defaultRatio: 1,
	},
	favicon: {
		label: "站点图标",
		format: "png",
		maxWidth: 192,
		maxHeight: 192,
		quality: 1,
		defaultRatio: 1,
	},
};

const UPLOAD_PRESET_OPTIONS = [
	["auto", "自动识别资源类型"],
	["generic", "通用图片 · 2000px · WebP 86"],
	["articleContent", "文章配图 · 1600px · WebP 82"],
	["articleCover", "文章封面 · 1600×1200 · WebP 84"],
	["avatar", "头像 · 512×512 · WebP 82"],
	["logo", "Logo · 1024×512 · WebP 88"],
	["wallpaperDesktop", "桌面壁纸 · 2560×1600 · WebP 80"],
	["wallpaperMobile", "移动壁纸 · 1280×1920 · WebP 78"],
	["musicCover", "音乐封面 · 512×512 · WebP 82"],
	["sponsorQr", "收款码 · 640×640 · PNG"],
	["favicon", "站点图标 · 192×192 · PNG"],
];

function faviconTargetSize(value) {
	const match = /(?:^|[-_])(\d{2,3})(?:x\d+)?(?:\.[a-z0-9]+)?$/i.exec(
		String(value || ""),
	);
	const size = match ? Number(match[1]) : 192;
	return [16, 32, 48, 64, 96, 120, 128, 152, 167, 180, 192, 256, 512].includes(
		size,
	)
		? size
		: 192;
}

function faviconProfileFor(value) {
	const size = faviconTargetSize(value);
	return {
		...IMAGE_OPTIMIZATION_PROFILES.favicon,
		label: `站点图标 ${size}×${size}`,
		maxWidth: size,
		maxHeight: size,
	};
}

function resolveOptimizationProfile({
	keyName = "",
	path = [],
	value = "",
	filename = "",
} = {}) {
	const pathKey = Array.isArray(path) ? pathKeyOf(path).toLowerCase() : "";
	if (pathKey.startsWith("profile.avatar")) {
		return IMAGE_OPTIMIZATION_PROFILES.avatar;
	}
	if (pathKey.startsWith("site.navbar.logo.")) {
		return IMAGE_OPTIMIZATION_PROFILES.logo;
	}
	if (pathKey.startsWith("site.favicon.") && keyName === "src") {
		return faviconProfileFor(value);
	}
	if (pathKey.startsWith("wallpaper.src.desktop")) {
		return IMAGE_OPTIMIZATION_PROFILES.wallpaperDesktop;
	}
	if (pathKey.startsWith("wallpaper.src.mobile")) {
		return IMAGE_OPTIMIZATION_PROFILES.wallpaperMobile;
	}
	if (pathKey.startsWith("sponsor.methods.") && keyName === "qrCode") {
		return IMAGE_OPTIMIZATION_PROFILES.sponsorQr;
	}
	if (
		pathKey.startsWith("sponsor.sponsors.") &&
		(keyName === "avatar" || keyName === "image")
	) {
		return IMAGE_OPTIMIZATION_PROFILES.sponsorAvatar;
	}
	if (pathKey.startsWith("music.") && keyName === "cover") {
		return IMAGE_OPTIMIZATION_PROFILES.musicCover;
	}
	if (pathKey.startsWith("friends.") && /logo|avatar|image/i.test(keyName)) {
		return IMAGE_OPTIMIZATION_PROFILES.logo;
	}
	const hintName = `${filename} ${value}`.toLowerCase();
	if (/wallpaper|desktop|壁纸/.test(hintName)) {
		return /mobile|移动/.test(hintName)
			? IMAGE_OPTIMIZATION_PROFILES.wallpaperMobile
			: IMAGE_OPTIMIZATION_PROFILES.wallpaperDesktop;
	}
	if (/avatar|头像/.test(hintName)) {
		return IMAGE_OPTIMIZATION_PROFILES.avatar;
	}
	if (/logo/.test(hintName)) {
		return IMAGE_OPTIMIZATION_PROFILES.logo;
	}
	if (/favicon|site[-_ ]?icon/.test(hintName)) {
		return faviconProfileFor(filename || value);
	}
	if (/qr|alipay|wechat|sponsor|打赏|收款/.test(hintName)) {
		return IMAGE_OPTIMIZATION_PROFILES.sponsorQr;
	}
	if (/cover|封面/.test(hintName)) {
		return IMAGE_OPTIMIZATION_PROFILES.articleCover;
	}
	return IMAGE_OPTIMIZATION_PROFILES.generic;
}

function resolveAssetOptimizationProfile(repoPath, filename = "") {
	const lower = String(repoPath || "").toLowerCase();
	if (/desktopwallpaper|desktop-wallpaper|wallpaper\/desktop/.test(lower)) {
		return IMAGE_OPTIMIZATION_PROFILES.wallpaperDesktop;
	}
	if (/mobilewallpaper|mobile-wallpaper|wallpaper\/mobile/.test(lower)) {
		return IMAGE_OPTIMIZATION_PROFILES.wallpaperMobile;
	}
	if (/favicon/.test(lower)) return faviconProfileFor(lower);
	if (/(^|\/)(logo|logos)\//.test(lower) || /logo[._/-]/.test(lower)) {
		return IMAGE_OPTIMIZATION_PROFILES.logo;
	}
	if (/avatar|头像/.test(lower)) return IMAGE_OPTIMIZATION_PROFILES.avatar;
	if (/sponsor/.test(lower)) return IMAGE_OPTIMIZATION_PROFILES.sponsorQr;
	if (/gallery/.test(lower)) return IMAGE_OPTIMIZATION_PROFILES.generic;
	if (/music/.test(lower) && /cover|album|art/.test(lower)) {
		return IMAGE_OPTIMIZATION_PROFILES.musicCover;
	}
	return resolveOptimizationProfile({ filename });
}

const CROPPABLE_EXTS = new Set([
	".png",
	".jpg",
	".jpeg",
	".webp",
	".avif",
	".bmp",
]);

const CROP_RATIOS = [
	["", "自由比例"],
	["1", "1 : 1（头像 / 图标）"],
	["1.7777778", "16 : 9（横幅 / 封面）"],
	["1.3333333", "4 : 3"],
	["0.75", "3 : 4"],
	["0.5625", "9 : 16（竖图）"],
	["original", "原图比例"],
];

const cropEncodeCache = new Map();

function clampNumber(value, min, max) {
	return Math.min(Math.max(value, min), max);
}

function canvasToBlob(canvas, mime, quality) {
	return new Promise((resolve) => {
		canvas.toBlob((blob) => resolve(blob), mime, quality);
	});
}

async function canEncodeImageMime(mime) {
	if (cropEncodeCache.has(mime)) return cropEncodeCache.get(mime);
	const canvas = document.createElement("canvas");
	canvas.width = 2;
	canvas.height = 2;
	const context = canvas.getContext("2d");
	context.fillStyle = "#0f8f6c";
	context.fillRect(0, 0, 2, 2);
	const blob = await canvasToBlob(canvas, mime, 0.8);
	const supported = Boolean(blob && blob.type === mime);
	cropEncodeCache.set(mime, supported);
	return supported;
}

function resizeCropRect(rect, position, dx, dy, ratio, imgW, imgH, min) {
	if (!ratio) {
		let left = rect.x;
		let top = rect.y;
		let right = rect.x + rect.w;
		let bottom = rect.y + rect.h;
		if (position.includes("w")) {
			left = clampNumber(left + dx, 0, right - min);
		}
		if (position.includes("e")) {
			right = clampNumber(right + dx, left + min, imgW);
		}
		if (position.includes("n")) {
			top = clampNumber(top + dy, 0, bottom - min);
		}
		if (position.includes("s")) {
			bottom = clampNumber(bottom + dy, top + min, imgH);
		}
		return { x: left, y: top, w: right - left, h: bottom - top };
	}
	const hasW = position.includes("w");
	const hasE = position.includes("e");
	const hasN = position.includes("n");
	const hasS = position.includes("s");
	const isCorner = position.length === 2;
	const wFromX = hasW ? rect.w - dx : hasE ? rect.w + dx : null;
	const wFromY = hasN
		? (rect.h - dy) * ratio
		: hasS
			? (rect.h + dy) * ratio
			: null;
	let targetW = wFromX;
	if (targetW === null) {
		targetW = wFromY;
	} else if (isCorner && wFromY !== null) {
		if (Math.abs(wFromY - rect.w) > Math.abs(wFromX - rect.w)) {
			targetW = wFromY;
		}
	}
	const minW = min * Math.max(1, ratio);
	let maxW = Number.POSITIVE_INFINITY;
	let anchorX;
	if (hasW) {
		anchorX = rect.x + rect.w;
		maxW = Math.min(maxW, anchorX);
	} else if (hasE) {
		anchorX = rect.x;
		maxW = Math.min(maxW, imgW - anchorX);
	} else {
		anchorX = rect.x + rect.w / 2;
		maxW = Math.min(maxW, 2 * Math.min(anchorX, imgW - anchorX));
	}
	let anchorY;
	if (hasN) {
		anchorY = rect.y + rect.h;
		maxW = Math.min(maxW, anchorY * ratio);
	} else if (hasS) {
		anchorY = rect.y;
		maxW = Math.min(maxW, (imgH - anchorY) * ratio);
	} else {
		anchorY = rect.y + rect.h / 2;
		maxW = Math.min(maxW, 2 * Math.min(anchorY, imgH - anchorY) * ratio);
	}
	if (!Number.isFinite(maxW)) maxW = imgW;
	const boundedW = clampNumber(targetW, Math.min(minW, maxW), maxW);
	const boundedH = boundedW / ratio;
	let x;
	if (hasW) x = anchorX - boundedW;
	else if (hasE) x = anchorX;
	else x = anchorX - boundedW / 2;
	let y;
	if (hasN) y = anchorY - boundedH;
	else if (hasS) y = anchorY;
	else y = anchorY - boundedH / 2;
	return {
		x: clampNumber(x, 0, imgW - boundedW),
		y: clampNumber(y, 0, imgH - boundedH),
		w: boundedW,
		h: boundedH,
	};
}

function openCropDialog(file, options = {}) {
	return new Promise((resolve, reject) => {
		const sourceExt = fileExtensionOf(file.name) || ".png";
		const fixedExt = options.fixedExtension || null;
		const outputMime = options.outputMime || "image/png";
		const outputExt = options.outputExt || ".png";
		const maxDimension = options.maxDimension || IMAGE_UPLOAD_MAX_DIMENSION;
		const maxWidth = options.maxWidth || maxDimension;
		const maxHeight = options.maxHeight || maxDimension;
		const quality = options.quality ?? IMAGE_UPLOAD_QUALITY;
		const objectUrl = URL.createObjectURL(file);
		let finished = false;
		let drag = null;
		let activeRatio = options.defaultRatio || null;
		let image = null;
		let imgW = 0;
		let imgH = 0;
		let viewScale = 1;
		let crop = null;

		const modal = el("div", {
			class: "crop-modal",
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "裁剪图片",
		});
		const dialog = el("div", { class: "crop-dialog" });
		const stage = el("div", { class: "crop-stage", hidden: true });
		const canvas = document.createElement("canvas");
		canvas.className = "crop-canvas";
		const cropBox = el("div", { class: "crop-box", hidden: true });
		const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"].map(
			(position) =>
				el("div", {
					class: `crop-handle crop-handle-${position}`,
					dataset: { position },
				}),
		);
		cropBox.append(...handles);
		stage.append(canvas, cropBox);
		const ratioSelect = el(
			"select",
			{ class: "crop-ratio" },
			CROP_RATIOS.map(([value, label]) => el("option", { value, text: label })),
		);
		if (options.defaultRatio) {
			ratioSelect.value = String(options.defaultRatio);
		}
		const sizeLabel = el("span", { class: "muted small" });
		const toolbar = el(
			"div",
			{ class: "crop-toolbar" },
			el("label", {}, "裁剪比例 ", ratioSelect),
			sizeLabel,
		);
		const cancelBtn = el("button", {
			type: "button",
			class: "btn",
			text: "取消",
		});
		const originalBtn = el("button", {
			type: "button",
			class: "btn",
			text: "原图上传",
			title: "跳过裁剪与自动优化，直接上传原文件",
			disabled: true,
		});
		const applyBtn = el("button", {
			type: "button",
			class: "btn primary",
			text: "应用裁剪并上传",
			disabled: true,
		});
		const loading = el("div", {
			class: "crop-loading muted",
			text: "正在读取图片…",
		});
		const formatSummary =
			outputMime === "image/png"
				? "PNG"
				: outputMime === "image/webp"
					? `WebP q${Math.round(quality * 100)}`
					: `${outputExt.slice(1).toUpperCase()} q${Math.round(quality * 100)}`;
		const titleName = `${file.name}${outputExt !== sourceExt ? ` → ${outputExt}` : ""}${
			options.profileLabel
				? ` · ${options.profileLabel} 优化：${maxWidth}×${maxHeight} · ${formatSummary}`
				: outputMime === "image/png"
					? ""
					: `（自动压缩，最长边 ${maxDimension}px）`
		}`;
		dialog.append(
			el(
				"div",
				{ class: "crop-head" },
				el("h3", { text: options.title || "裁剪图片" }),
				el("div", { class: "muted small", text: titleName }),
			),
			stage,
			toolbar,
			el(
				"div",
				{ class: "crop-footer" },
				el("span", {
					class: "muted small",
					text:
						options.hint ||
						"拖动裁剪框移动，拖动边缘或四角调整范围；Esc 取消。",
				}),
				el("div", { class: "actions" }, cancelBtn, originalBtn, applyBtn),
			),
			loading,
		);
		modal.append(dialog);

		function onKeyDown(event) {
			if (event.key === "Escape") {
				event.preventDefault();
				cleanup(null);
			}
		}

		function onPointerDown(event) {
			if (!crop || (event.button !== undefined && event.button !== 0)) return;
			const position = event.currentTarget.dataset.position || "move";
			event.preventDefault();
			event.stopPropagation();
			drag = {
				position,
				startX: event.clientX,
				startY: event.clientY,
				rect: { ...crop },
				ratio: activeRatio,
				min: Math.max(8, 16 / viewScale),
			};
		}

		function onPointerMove(event) {
			if (!drag || !crop) return;
			const dx = (event.clientX - drag.startX) / viewScale;
			const dy = (event.clientY - drag.startY) / viewScale;
			if (drag.position === "move") {
				crop = {
					...drag.rect,
					x: clampNumber(drag.rect.x + dx, 0, imgW - drag.rect.w),
					y: clampNumber(drag.rect.y + dy, 0, imgH - drag.rect.h),
				};
			} else {
				crop = resizeCropRect(
					drag.rect,
					drag.position,
					dx,
					dy,
					drag.ratio,
					imgW,
					imgH,
					drag.min,
				);
			}
			updateBox();
		}

		function onPointerUp() {
			drag = null;
		}

		function cleanup(value, error) {
			if (finished) return;
			finished = true;
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("pointercancel", onPointerUp);
			URL.revokeObjectURL(objectUrl);
			modal.remove();
			if (error) reject(error);
			else resolve(value);
		}

		function fitOutputSize(width, height) {
			const scale = Math.min(1, maxWidth / width, maxHeight / height);
			return {
				width: Math.max(1, Math.round(width * scale)),
				height: Math.max(1, Math.round(height * scale)),
			};
		}

		function updateBox() {
			if (!crop) return;
			cropBox.style.left = `${crop.x * viewScale}px`;
			cropBox.style.top = `${crop.y * viewScale}px`;
			cropBox.style.width = `${crop.w * viewScale}px`;
			cropBox.style.height = `${crop.h * viewScale}px`;
			const outputSize = fitOutputSize(crop.w, crop.h);
			sizeLabel.textContent = `输出 ${outputSize.width} × ${outputSize.height} px`;
		}

		cropBox.addEventListener("pointerdown", onPointerDown);
		for (const handle of handles) {
			handle.addEventListener("pointerdown", onPointerDown);
		}
		cancelBtn.addEventListener("click", () => cleanup(null));
		originalBtn.addEventListener("click", () =>
			cleanup({ file, cropped: false }),
		);
		ratioSelect.addEventListener("change", () => {
			const selected = ratioSelect.value;
			activeRatio =
				selected === ""
					? null
					: selected === "original"
						? imgW / imgH
						: Number(selected);
			if (activeRatio && imgW && imgH) {
				let width = imgW;
				let height = width / activeRatio;
				if (height > imgH) {
					height = imgH;
					width = height * activeRatio;
				}
				crop = {
					x: (imgW - width) / 2,
					y: (imgH - height) / 2,
					w: width,
					h: height,
				};
				updateBox();
			}
		});
		applyBtn.addEventListener("click", async () => {
			if (!crop || !image) return;
			applyBtn.disabled = true;
			try {
				const sx = clampNumber(Math.round(crop.x), 0, imgW - 1);
				const sy = clampNumber(Math.round(crop.y), 0, imgH - 1);
				const sw = Math.max(1, Math.min(Math.round(crop.w), imgW - sx));
				const sh = Math.max(1, Math.min(Math.round(crop.h), imgH - sy));
				const outputSize = fitOutputSize(sw, sh);
				const outCanvas = document.createElement("canvas");
				outCanvas.width = outputSize.width;
				outCanvas.height = outputSize.height;
				const context = outCanvas.getContext("2d");
				if (outputMime === "image/jpeg") {
					context.fillStyle = "#ffffff";
					context.fillRect(0, 0, outputSize.width, outputSize.height);
				}
				context.drawImage(
					image,
					sx,
					sy,
					sw,
					sh,
					0,
					0,
					outputSize.width,
					outputSize.height,
				);
				const blob = await canvasToBlob(
					outCanvas,
					outputMime,
					outputMime === "image/png" ? undefined : quality,
				);
				if (!blob) throw new Error("生成裁剪图片失败");
				let finalExt = outputExt;
				if (blob.type && blob.type !== outputMime) {
					if (fixedExt) {
						throw new Error(
							`当前浏览器无法输出 ${fixedExt} 格式，请选择「原图上传」`,
						);
					}
					finalExt = EXT_BY_CROP_MIME[blob.type] || finalExt;
				}
				const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
				const resultFile = new File([blob], `${baseName}${finalExt}`, {
					type: blob.type || outputMime,
					lastModified: Date.now(),
				});
				cleanup({ file: resultFile, cropped: true });
			} catch (error) {
				applyBtn.disabled = false;
				toast(error.message, "error", 6000);
			}
		});

		window.addEventListener("keydown", onKeyDown);
		window.addEventListener("pointermove", onPointerMove);
		window.addEventListener("pointerup", onPointerUp);
		window.addEventListener("pointercancel", onPointerUp);
		document.body.append(modal);

		image = new Image();
		image.onload = () => {
			imgW = image.naturalWidth;
			imgH = image.naturalHeight;
			if (!imgW || !imgH) {
				cleanup(null, new Error("图片尺寸无效，无法裁剪"));
				return;
			}
			const maxW = Math.min(760, Math.max(260, window.innerWidth - 120));
			const maxH = Math.min(460, Math.max(220, window.innerHeight - 300));
			viewScale = Math.min(maxW / imgW, maxH / imgH, 1);
			const displayW = Math.max(1, Math.round(imgW * viewScale));
			const displayH = Math.max(1, Math.round(imgH * viewScale));
			viewScale = Math.min(displayW / imgW, displayH / imgH);
			canvas.width = imgW;
			canvas.height = imgH;
			canvas.style.width = `${displayW}px`;
			canvas.style.height = `${displayH}px`;
			stage.style.width = `${displayW}px`;
			stage.style.height = `${displayH}px`;
			const context = canvas.getContext("2d");
			context.drawImage(image, 0, 0);
			crop = { x: 0, y: 0, w: imgW, h: imgH };
			if (activeRatio && imgW && imgH) {
				let width = imgW;
				let height = width / activeRatio;
				if (height > imgH) {
					height = imgH;
					width = height * activeRatio;
				}
				crop = {
					x: (imgW - width) / 2,
					y: (imgH - height) / 2,
					w: width,
					h: height,
				};
			}
			updateBox();
			loading.remove();
			stage.hidden = false;
			cropBox.hidden = false;
			originalBtn.disabled = false;
			applyBtn.disabled = false;
		};
		image.onerror = () => {
			cleanup(null, new Error("图片读取失败，无法裁剪"));
		};
		image.src = objectUrl;
	});
}

async function prepareUploadFile(file, options = {}) {
	const sourceExt = fileExtensionOf(file.name);
	if (!CROPPABLE_EXTS.has(sourceExt)) return file;
	const fixedExt = options.fixedExtension || null;
	if (fixedExt && !CROPPABLE_EXTS.has(fixedExt)) return file;
	const profile =
		options.profile ||
		resolveOptimizationProfile({
			keyName: options.keyName || "",
			path: options.path || [],
			value: options.value || "",
			filename: file.name,
		});
	let outputExt = fixedExt || sourceExt;
	let outputMime = CROP_MIME_BY_EXT[outputExt];
	if (!outputMime) {
		if (fixedExt) return file;
		outputMime = "image/png";
		outputExt = ".png";
	}
	const preferredFormat = fixedExt ? null : profile.format || "webp";
	if (!fixedExt) {
		if (preferredFormat === "png") {
			outputMime = "image/png";
			outputExt = ".png";
		} else if (sourceExt === ".avif" && preferredFormat !== "avif") {
			const avifSupported = await canEncodeImageMime("image/avif");
			if (!avifSupported) {
				if (await canEncodeImageMime("image/webp")) {
					outputMime = "image/webp";
					outputExt = ".webp";
				} else {
					outputMime = "image/png";
					outputExt = ".png";
				}
			}
		} else if (preferredFormat !== "avif" && outputMime !== "image/webp") {
			if (await canEncodeImageMime("image/webp")) {
				outputMime = "image/webp";
				outputExt = ".webp";
			}
		}
	}
	if (outputMime === "image/avif") {
		const supported = await canEncodeImageMime("image/avif");
		if (!supported) {
			if (fixedExt) {
				toast("当前浏览器无法重新编码 .avif，将直接上传原图", "warn", 4500);
				return file;
			}
			if (preferredFormat === "png") {
				outputMime = "image/png";
				outputExt = ".png";
			} else if (await canEncodeImageMime("image/webp")) {
				outputMime = "image/webp";
				outputExt = ".webp";
			} else {
				outputMime = "image/png";
				outputExt = ".png";
			}
		}
	}
	const result = await openCropDialog(file, {
		fixedExtension: fixedExt,
		outputMime,
		outputExt,
		maxWidth: profile.maxWidth,
		maxHeight: profile.maxHeight,
		quality: profile.quality,
		defaultRatio: profile.defaultRatio,
		profileLabel: profile.label,
		title: options.title,
		hint: options.hint,
	});
	return result ? result.file : null;
}

async function uploadLocalFile(file, options = {}) {
	const base64 = await readFileBase64(file);
	const result = await api("/api/media", {
		method: "POST",
		body: { filename: file.name, data: base64 },
	});
	if (!state.media.some((item) => item.filename === result.media.filename)) {
		state.media.unshift(result.media);
	}
	applySyncResult(result.sync, {
		silentSuccess: Boolean(options.silentSuccess),
	});
	updateNavCounts();
	return result.media;
}

function createImageStringControl(value, setValue, options = {}) {
	const wrapper = el("div", { class: "input-row" });
	const input = el("input", {
		type: "text",
		value,
		on: { input: (event) => setValue(event.target.value) },
	});
	const fileInput = el("input", {
		type: "file",
		accept: "image/*,video/*,audio/*",
		hidden: true,
	});
	const preview = el("img", { class: "preview", alt: "预览" });
	preview.hidden = true;
	const updatePreview = (source) => {
		const src = previewSrc(source);
		if (src) {
			preview.src = src;
			preview.hidden = false;
		} else {
			preview.hidden = true;
			preview.removeAttribute("src");
		}
	};
	updatePreview(value);
	const uploadBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "上传",
		on: { click: () => fileInput.click() },
	});
	fileInput.addEventListener("change", async () => {
		const file = fileInput.files?.[0];
		if (!file) return;
		uploadBtn.disabled = true;
		try {
			const profile =
				options.optimizeProfile ||
				resolveOptimizationProfile({
					keyName: options.keyName || "",
					path: options.path || [],
					value: value || input.value || "",
					filename: file.name,
				});
			const prepared = await prepareUploadFile(file, {
				profile,
				title: options.title || "裁剪图片",
			});
			if (!prepared) return;
			const media = await uploadLocalFile(prepared, { silentSuccess: true });
			input.value = `/uploads/${media.filename}`;
			setValue(input.value);
			updatePreview(input.value);
			const optimizationNote =
				prepared !== file ? `${profile.label}已自动优化` : "已保留原文件/原图";
			toast(
				options.uploadHint ||
					`图片已上传并填入路径（${optimizationNote}，已加入同步列表），请点击「保存」后生效`,
				"warn",
				5200,
			);
		} catch (error) {
			toast(error.message, "error", 5500);
		} finally {
			uploadBtn.disabled = false;
			fileInput.value = "";
		}
	});
	input.addEventListener("input", () => updatePreview(input.value));
	wrapper.append(input, uploadBtn, fileInput);
	const container = el("div", {}, wrapper, preview);
	return { container, updatePreview };
}

function hueToRgbChannels(hue) {
	const normalized = (((hue % 360) + 360) % 360) / 60;
	const saturation = 0.78;
	const value = 0.86;
	const chroma = value * saturation;
	const x = chroma * (1 - Math.abs((normalized % 2) - 1));
	const m = value - chroma;
	let r = 0;
	let g = 0;
	let b = 0;
	if (normalized < 1) {
		r = chroma;
		g = x;
	} else if (normalized < 2) {
		r = x;
		g = chroma;
	} else if (normalized < 3) {
		g = chroma;
		b = x;
	} else if (normalized < 4) {
		g = x;
		b = chroma;
	} else if (normalized < 5) {
		r = x;
		b = chroma;
	} else {
		r = chroma;
		b = x;
	}
	return [
		Math.round((r + m) * 255),
		Math.round((g + m) * 255),
		Math.round((b + m) * 255),
	];
}

function rgbChannelsToHue(red, green, blue) {
	const r = red / 255;
	const g = green / 255;
	const b = blue / 255;
	const max = Math.max(r, g, b);
	const min = Math.min(r, g, b);
	const delta = max - min;
	if (delta < 0.001) return null;
	let hue;
	if (max === r) {
		hue = ((g - b) / delta) % 6;
	} else if (max === g) {
		hue = (b - r) / delta + 2;
	} else {
		hue = (r - g) / delta + 4;
	}
	return Math.round((((hue * 60 + 360) % 360) + 360) % 360);
}

function rgbChannelsToHex(rgb) {
	return `#${rgb
		.map((value) =>
			Math.max(0, Math.min(255, value)).toString(16).padStart(2, "0"),
		)
		.join("")}`;
}

function hexToRgbChannels(hex) {
	const match = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
	if (!match) return null;
	const value = match[1];
	return [
		Number.parseInt(value.slice(0, 2), 16),
		Number.parseInt(value.slice(2, 4), 16),
		Number.parseInt(value.slice(4, 6), 16),
	];
}

function createHueColorPicker(initialValue, setValue) {
	let hue = Number(initialValue);
	if (!Number.isFinite(hue)) hue = 165;
	hue = Math.max(0, Math.min(360, Math.round(hue)));
	let rgb = hueToRgbChannels(hue);

	const nativePicker = el("input", {
		type: "color",
		class: "color-native",
		value: rgbChannelsToHex(rgb),
		"aria-label": "RGB 调色盘",
	});
	const hueNumber = el("input", {
		type: "number",
		class: "color-hue-number",
		min: 0,
		max: 360,
		step: 1,
		value: hue,
		"aria-label": "色相数值 (0-360)",
	});
	const hexLabel = el("code", { class: "color-hex" });
	const channels = ["R", "G", "B"].map((label, index) => {
		const range = el("input", {
			type: "range",
			min: 0,
			max: 255,
			step: 1,
			value: rgb[index],
			"aria-label": `${label} 通道`,
		});
		const number = el("input", {
			type: "number",
			min: 0,
			max: 255,
			step: 1,
			value: rgb[index],
			"aria-label": `${label} 数值`,
		});
		return { index, label, range, number };
	});

	const syncControls = () => {
		const hex = rgbChannelsToHex(rgb);
		nativePicker.value = hex;
		hexLabel.textContent = hex.toUpperCase();
		hueNumber.value = String(hue);
		for (const channel of channels) {
			channel.range.value = String(rgb[channel.index]);
			channel.number.value = String(rgb[channel.index]);
		}
	};
	const commitRgb = () => {
		const nextHue = rgbChannelsToHue(rgb[0], rgb[1], rgb[2]);
		if (nextHue !== null) hue = nextHue;
		syncControls();
		setValue(hue);
	};
	const updateChannel = (channelIndex, rawValue) => {
		const parsed = Number(rawValue);
		if (!Number.isFinite(parsed)) return;
		const next = rgb.slice();
		next[channelIndex] = Math.max(0, Math.min(255, Math.round(parsed)));
		rgb = next;
		commitRgb();
	};
	hueNumber.addEventListener("input", () => {
		if (hueNumber.value === "") return;
		const parsed = Number(hueNumber.value);
		if (!Number.isFinite(parsed)) return;
		hue = Math.max(0, Math.min(360, Math.round(parsed)));
		rgb = hueToRgbChannels(hue);
		syncControls();
		setValue(hue);
	});
	nativePicker.addEventListener("input", () => {
		const parsed = hexToRgbChannels(nativePicker.value);
		if (!parsed) return;
		rgb = parsed;
		commitRgb();
	});
	for (const channel of channels) {
		channel.range.addEventListener("input", () =>
			updateChannel(channel.index, channel.range.value),
		);
		channel.number.addEventListener("input", () => {
			if (channel.number.value === "") return;
			updateChannel(channel.index, channel.number.value);
		});
	}
	syncControls();
	const top = el(
		"div",
		{ class: "color-picker-top" },
		el("label", { class: "color-swatch-label" }, nativePicker),
		el(
			"label",
			{ class: "color-hue-field" },
			el("span", { text: "色相" }),
			hueNumber,
			el("span", { text: "°" }),
		),
		el(
			"div",
			{ class: "color-hex-wrap" },
			el("span", { class: "small muted", text: "HEX" }),
			hexLabel,
		),
	);
	const sliders = el(
		"div",
		{ class: "rgb-sliders" },
		channels.map((channel) =>
			el(
				"div",
				{ class: "rgb-row" },
				el("span", { class: "rgb-label", text: channel.label }),
				channel.range,
				channel.number,
			),
		),
	);
	return el(
		"div",
		{ class: "color-picker" },
		top,
		sliders,
		el("div", {
			class: "color-picker-note small muted",
			text: "拖动 RGB 滑块或使用取色器，自动换算为主题色相",
		}),
	);
}

function renderPrimitiveControl(value, path, setValue) {
	const keyName =
		[...path].reverse().find((item) => typeof item === "string") || "";
	const pathKey = pathKeyOf(path);
	if (pathKey === "site.themeColor.hue") {
		return createHueColorPicker(value, setValue);
	}
	if (typeof value === "boolean") {
		return el(
			"div",
			{ class: "check-row" },
			el("input", {
				type: "checkbox",
				checked: value,
				on: { change: (event) => setValue(event.target.checked) },
			}),
		);
	}
	if (typeof value === "number") {
		return el("input", {
			type: "number",
			step: "any",
			value,
			on: {
				input: (event) => {
					const parsed = Number(event.target.value);
					if (event.target.value !== "" && Number.isFinite(parsed))
						setValue(parsed);
				},
			},
		});
	}
	if (typeof value === "string") {
		const choices = choicesForPath(pathKey);
		if (choices) {
			const options = choices.includes(value) ? choices : [value, ...choices];
			const select = el(
				"select",
				{ on: { change: (event) => setValue(event.target.value) } },
				options.map((option) => {
					const label = choiceLabelFor(pathKey, option);
					return el(
						"option",
						{ value: option, selected: option === value },
						option === "" || label === option ? label : `${label} (${option})`,
					);
				}),
			);
			return select;
		}
		if (isUploadField(keyName, path)) {
			const { container } = createImageStringControl(value, setValue, {
				keyName,
				path,
				value,
			});
			return container;
		}
		const multiline =
			keyName === "content" ||
			keyName === "usage" ||
			keyName === "body" ||
			value.length > 120 ||
			value.includes("\n");
		if (multiline) {
			return el("textarea", {
				rows:
					keyName === "body"
						? 8
						: keyName === "content" || keyName === "usage"
							? 4
							: 3,
				value,
				on: { input: (event) => setValue(event.target.value) },
			});
		}
		return el("input", {
			type: "text",
			value,
			on: { input: (event) => setValue(event.target.value) },
		});
	}
	if (value === null) {
		return el("input", {
			type: "text",
			on: { input: (event) => setValue(event.target.value || null) },
		});
	}
	return el("input", {
		type: "text",
		value: String(value ?? ""),
		on: { input: (event) => setValue(event.target.value) },
	});
}

function emptyItemFor(path) {
	const lastKey =
		[...path].reverse().find((item) => typeof item === "string") || "";
	const settingKey = typeof path[0] === "string" ? path[0] : "";
	if (lastKey === "groups" && settingKey === "booknav") {
		return {
			id: "",
			name: "",
			icon: "",
			desc: "",
			weight: 0,
			enabled: true,
			items: [],
		};
	}
	if (lastKey === "items") {
		if (settingKey === "dynamic") {
			return {
				id: "",
				published: "",
				pinned: false,
				location: "",
				content: "",
			};
		}
		if (settingKey === "projects") {
			return {
				slug: "",
				title: "",
				published: "",
				draft: false,
				order: 0,
				description: "",
				image: "",
				tags: [],
				link: [],
				status: "",
				lang: "",
				body: "",
			};
		}
		if (settingKey === "booknav") {
			return {
				title: "",
				url: "",
				desc: "",
				icon: "",
				weight: 0,
				enabled: true,
			};
		}
	}
	if (lastKey === "albums" && settingKey === "gallery") {
		return {
			id: "",
			name: "",
			description: "",
			location: "",
			date: "",
			tags: [],
			cover: "",
			password: "",
			passwordHint: "",
			photos: [],
		};
	}
	if (lastKey === "link" && settingKey === "projects") {
		return { label: "", icon: "", value: "" };
	}
	const templates = {
		links: { name: "", icon: "", url: "", showName: false },
		favicon: { src: "", theme: "", sizes: "" },
		friends: {
			title: "",
			imgurl: "",
			desc: "",
			siteurl: "",
			tags: [],
			weight: 0,
			enabled: true,
		},
		methods: {
			name: "",
			icon: "",
			qrCode: "",
			link: "",
			description: "",
			enabled: true,
		},
		sponsors: { name: "", avatar: "", amount: "", date: "" },
		playlist: { name: "", artist: "", url: "", cover: "", lrc: "" },
	};
	if (lastKey in templates) return structuredClone(templates[lastKey]);
	return "";
}

function renderArrayField(key, arr, path, notify) {
	const container = el("div", { class: "field" });
	const list = el("div", { class: "array-items" });
	const rerender = () => {
		list.replaceChildren();
		if (!arr.length) {
			list.append(el("div", { class: "muted small", text: "暂无条目" }));
		}
		arr.forEach((item, index) => {
			const itemPath = [...path, index];
			const body = el("div", { class: "array-item-body" });
			if (isPlainObject(item)) {
				body.append(renderObject(item, itemPath, notify));
			} else {
				const control = renderPrimitiveControl(item, itemPath, (newValue) => {
					arr[index] = newValue;
					notify();
				});
				body.append(control);
			}
			const removeBtn = el("button", {
				type: "button",
				class: "btn small danger remove-btn",
				text: "移除",
				on: {
					click: () => {
						arr.splice(index, 1);
						notify();
						rerender();
					},
				},
			});
			list.append(
				el(
					"div",
					{ class: `array-item ${isPlainObject(item) ? "object-item" : ""}` },
					el("div", { class: "muted small", text: `${index + 1}.` }),
					body,
					removeBtn,
				),
			);
		});
	};
	rerender();
	const addBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "＋ 添加",
		on: {
			click: () => {
				arr.push(emptyItemFor(path));
				notify();
				rerender();
			},
		},
	});
	container.append(
		el(
			"div",
			{ class: "field-label" },
			el("span", { text: labelFor(key, path) }),
			el("code", { class: "key", text: key }),
		),
		el("div", { class: "array-field" }, list, addBtn),
	);
	return container;
}

function renderValueField(key, value, path, setValue, notify) {
	const hint = fieldHintFor(path);
	if (Array.isArray(value)) {
		const field = renderArrayField(key, value, path, notify);
		if (hint) field.append(el("div", { class: "hint", text: hint }));
		return field;
	}
	if (isPlainObject(value)) {
		const group = el(
			"fieldset",
			{ class: "field-group" },
			el(
				"legend",
				{},
				el("span", { text: labelFor(key, path) }),
				" ",
				el("code", { class: "key", text: key }),
			),
		);
		group.append(renderObject(value, path, notify));
		return group;
	}
	if (typeof value === "boolean") {
		const checkbox = el("input", {
			type: "checkbox",
			checked: value,
			on: { change: (event) => setValue(event.target.checked) },
		});
		return el(
			"div",
			{ class: "field check" },
			el(
				"div",
				{ class: "check-row" },
				checkbox,
				el(
					"label",
					{},
					el("span", { text: labelFor(key, path) }),
					" ",
					el("code", { class: "key", text: key }),
				),
			),
			hint ? el("div", { class: "hint", text: hint }) : null,
		);
	}
	const control = renderPrimitiveControl(value, path, setValue);
	return el(
		"div",
		{ class: "field" },
		el(
			"div",
			{ class: "field-label" },
			el("span", { text: labelFor(key, path) }),
			el("code", { class: "key", text: key }),
		),
		control,
		hint ? el("div", { class: "hint", text: hint }) : null,
	);
}

function renderObject(obj, path, notify) {
	const frag = document.createDocumentFragment();
	for (const key of Object.keys(obj)) {
		frag.append(
			renderValueField(
				key,
				obj[key],
				[...path, key],
				(newValue) => {
					obj[key] = newValue;
					notify();
				},
				notify,
			),
		);
	}
	return frag;
}

function renderSettingSections(draft, key, notifyDirty) {
	const groups = SETTING_SECTIONS[key];
	if (!groups) return renderObject(draft, [key], notifyDirty);
	const frag = document.createDocumentFragment();
	const used = new Set();
	for (const group of groups) {
		const keys = group.keys.filter((item) => item in draft);
		if (!keys.length) continue;
		const section = el(
			"fieldset",
			{ class: "field-group setting-section" },
			el("legend", {}, el("span", { text: group.title })),
		);
		for (const fieldKey of keys) {
			used.add(fieldKey);
			section.append(
				renderValueField(
					fieldKey,
					draft[fieldKey],
					[key, fieldKey],
					(newValue) => {
						draft[fieldKey] = newValue;
						notifyDirty();
					},
					notifyDirty,
				),
			);
		}
		frag.append(section);
	}
	const remaining = Object.keys(draft).filter((item) => !used.has(item));
	if (remaining.length) {
		const section = el(
			"fieldset",
			{ class: "field-group setting-section" },
			el("legend", {}, el("span", { text: "其他设置" })),
		);
		for (const fieldKey of remaining) {
			section.append(
				renderValueField(
					fieldKey,
					draft[fieldKey],
					[key, fieldKey],
					(newValue) => {
						draft[fieldKey] = newValue;
						notifyDirty();
					},
					notifyDirty,
				),
			);
		}
		frag.append(section);
	}
	return frag;
}

function renderSettingsEditor(key) {
	const draft = structuredClone(state.settings[key]);
	state.settingsDraft[key] = draft;
	state.dirty = false;
	const title = TABS.find((item) => item.id === key)?.label || key;
	const dirtyBadge = el("span", {
		class: "badge neutral",
		text: "有未保存修改",
		hidden: true,
	});
	const notifyDirty = () => {
		markDirty();
		dirtyBadge.hidden = false;
		if (key === "site" || key === "wallpaper") applyAdminTheme();
	};
	const saveBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "保存",
	});
	const reloadBtn = el("button", {
		type: "button",
		class: "btn",
		text: "重新加载",
		on: {
			click: () => {
				if (state.dirty && !window.confirm("放弃当前未保存的修改？")) return;
				state.settingsDraft[key] = structuredClone(state.settings[key]);
				state.dirty = false;
				if (key === "site" || key === "wallpaper") applyAdminTheme();
				renderContent();
			},
		},
	});
	saveBtn.addEventListener("click", async () => {
		saveBtn.disabled = true;
		try {
			const result = await api(`/api/settings/${encodeURIComponent(key)}`, {
				method: "PUT",
				body: { value: state.settingsDraft[key] },
			});
			state.settings[key] = result.value;
			state.dirty = false;
			dirtyBadge.hidden = true;
			if (key === "site" || key === "wallpaper") applyAdminTheme();
			applySyncResult(result.sync, { silentSuccess: true });
			toast(`${title} 已保存，已加入同步列表`, "ok", 3200);
		} catch (error) {
			toast(error.message, "error", 6000);
		} finally {
			saveBtn.disabled = false;
		}
	});
	const form = el("div", { class: "settings-form" });
	form.append(renderSettingSections(draft, key, notifyDirty));
	const headerActions = el("div", { class: "actions" });
	if (PREVIEWABLE_SETTING_TABS.has(key)) {
		headerActions.append(
			el("button", {
				type: "button",
				class: "btn",
				text: "预览效果",
				on: { click: () => openSettingsPreview(key) },
			}),
		);
	}
	headerActions.append(dirtyBadge, reloadBtn, saveBtn);
	const panel = el(
		"div",
		{ class: "panel" },
		el(
			"div",
			{ class: "panel-header" },
			el(
				"div",
				{},
				el("h2", { text: title }),
				el("p", {
					class: "muted",
					text:
						PREVIEWABLE_SETTING_TABS.has(key) || key === "footer"
							? "修改后点击「预览效果」可查看当前草稿（未保存也可预览）；保存后加入同步列表，点击右上角「立即同步」后推送到 GitHub。"
							: "修改后点击保存，会写入 src/config/generated/ 并加入同步列表；点击右上角「立即同步」后推送到 GitHub。",
				}),
			),
			headerActions,
		),
		form,
	);
	return panel;
}

function renderFooterEditor() {
	const draft = { text: state.settings.footer || "" };
	state.settingsDraft.footer = draft.text;
	state.dirty = false;
	const dirtyBadge = el("span", {
		class: "badge neutral",
		text: "有未保存修改",
		hidden: true,
	});
	const textarea = el("textarea", {
		class: "code",
		rows: 16,
		value: draft.text,
		on: {
			input: (event) => {
				state.settingsDraft.footer = event.target.value;
				state.dirty = true;
				dirtyBadge.hidden = false;
			},
		},
	});
	const saveBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "保存",
	});
	saveBtn.addEventListener("click", async () => {
		saveBtn.disabled = true;
		try {
			const result = await api("/api/settings/footer", {
				method: "PUT",
				body: { value: state.settingsDraft.footer },
			});
			state.settings.footer = result.value;
			state.dirty = false;
			dirtyBadge.hidden = true;
			applySyncResult(result.sync, { silentSuccess: true });
			toast("页脚 HTML 已保存，已加入同步列表", "ok", 3200);
		} catch (error) {
			toast(error.message, "error", 6000);
		} finally {
			saveBtn.disabled = false;
		}
	});
	return el(
		"div",
		{ class: "panel" },
		el(
			"div",
			{ class: "panel-header" },
			el(
				"div",
				{},
				el("h2", { text: "页脚 HTML" }),
				el("p", {
					class: "muted",
					text: "写入 src/config/FooterConfig.html，保存后加入同步列表；可点击「预览效果」沙盒渲染当前草稿。",
				}),
			),
			el(
				"div",
				{ class: "actions" },
				el("button", {
					type: "button",
					class: "btn",
					text: "预览效果",
					on: { click: openFooterPreview },
				}),
				dirtyBadge,
				saveBtn,
			),
		),
		el("div", { class: "field" }, textarea),
	);
}

// ── Preview modal ─────────────────────────────────────

const PREVIEWABLE_SETTING_TABS = new Set([
	"site",
	"wallpaper",
	"announcement",
	"profile",
]);

function closePreviewModal() {
	if (state.previewKeyHandler) {
		document.removeEventListener("keydown", state.previewKeyHandler);
		state.previewKeyHandler = null;
	}
	if (state.previewModal) {
		state.previewModal.remove();
		state.previewModal = null;
	}
}

function openPreviewModal({ title, subtitle = "", className = "" }) {
	closePreviewModal();
	const toolbarHost = el("div", { class: "preview-head-actions" });
	const closeBtn = el("button", {
		type: "button",
		class: "btn",
		text: "关闭",
		on: { click: closePreviewModal },
	});
	toolbarHost.append(closeBtn);
	const bodyEl = el("div", { class: "preview-body" });
	const dialog = el(
		"div",
		{ class: `crop-dialog preview-dialog ${className}`.trim() },
		el(
			"div",
			{ class: "crop-head preview-head" },
			el(
				"div",
				{},
				el("h3", { text: title }),
				subtitle
					? el("div", { class: "muted small preview-subtitle", text: subtitle })
					: null,
			),
			toolbarHost,
		),
		bodyEl,
	);
	const modal = el("div", { class: "crop-modal preview-modal" }, dialog);
	modal.addEventListener("click", (event) => {
		if (event.target === modal) closePreviewModal();
	});
	state.previewModal = modal;
	state.previewKeyHandler = (event) => {
		if (event.key === "Escape") closePreviewModal();
	};
	document.addEventListener("keydown", state.previewKeyHandler);
	document.body.append(modal);
	return { dialog, bodyEl, toolbarHost };
}

function resolvedSiteMode(site) {
	const mode = site?.themeColor?.defaultMode || "system";
	if (mode === "light" || mode === "dark") return mode;
	return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function previewHue(site, wallpaper = null) {
	const configured = Number(site?.themeColor?.hue);
	const fallback = Number.isFinite(configured) ? configured : 165;
	if (site?.themeColor?.autoHue === false) return fallback;
	const source = adminWallpaperPreviewSource(
		wallpaper || adminActiveThemeSettings().wallpaper,
	);
	if (!source) return fallback;
	if (adminAutoHueCache.has(source.src)) {
		const cached = adminAutoHueCache.get(source.src);
		return Number.isFinite(cached) ? cached : fallback;
	}
	if (!adminAutoHuePending.has(source.src)) {
		computeAdminImageHue(source.src).then((computed) => {
			if (Number.isFinite(computed)) {
				applyAdminAutoHueResult(source.src, computed);
			}
		});
	}
	return fallback;
}

function buildPreviewSurface(site, mode, className = "", wallpaper = null) {
	const surface = el("div", {
		class: `preview-surface ${className}`.trim(),
		dataset: { theme: mode },
	});
	const resolvedWallpaper = wallpaper || adminActiveThemeSettings().wallpaper;
	const autoSource =
		site?.themeColor?.autoHue === false
			? null
			: adminWallpaperPreviewSource(resolvedWallpaper);
	surface.dataset.autoHue = autoSource ? "1" : "0";
	surface.dataset.hueSource = autoSource?.src || "";
	surface.style.setProperty(
		"--theme-hue",
		String(previewHue(site, resolvedWallpaper)),
	);
	return surface;
}

function buildPreviewModeToggle(surface, initialMode) {
	const lightBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "亮色预览",
	});
	const darkBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "深色预览",
	});
	const setMode = (mode) => {
		surface.dataset.theme = mode;
		lightBtn.classList.toggle("primary", mode === "light");
		darkBtn.classList.toggle("primary", mode === "dark");
	};
	lightBtn.addEventListener("click", () => setMode("light"));
	darkBtn.addEventListener("click", () => setMode("dark"));
	setMode(initialMode);
	return el("div", { class: "preview-mode-toggle" }, lightBtn, darkBtn);
}

function firstPreviewImage(list) {
	const values = Array.isArray(list) ? list : [list];
	for (const item of values) {
		if (typeof item !== "string" || !item) continue;
		const mapped = previewSrc(item);
		if (mapped) return mapped;
		if (/^https?:\/\//i.test(item)) return item;
	}
	return null;
}

function previewLogoNode(site) {
	const logo = site?.navbar?.logo || {};
	const wrapper = el("div", { class: "pv-logo" });
	if (logo.type === "icon") {
		wrapper.append(
			el("span", {
				class: "pv-logo-icon",
				text: logo.value || logo.alt || "🍀",
			}),
		);
		return wrapper;
	}
	const mapLogo = (value) => {
		if (!value) return null;
		if (logo.type === "url" && /^https?:\/\//i.test(value)) return value;
		return previewSrc(value);
	};
	const lightSrc = mapLogo(logo.value);
	const darkSrc = mapLogo(logo.valueDark) || lightSrc;
	if (!lightSrc && !darkSrc) {
		wrapper.append(
			el("span", { class: "pv-logo-icon", text: logo.alt || "🍀" }),
		);
		return wrapper;
	}
	const addLogoImage = (className, src) => {
		if (!src) return;
		const img = el("img", {
			class: className,
			src,
			alt: logo.alt || "Logo",
		});
		img.addEventListener("error", () => img.remove());
		wrapper.append(img);
	};
	addLogoImage("pv-logo-light", lightSrc);
	addLogoImage("pv-logo-dark", darkSrc);
	return wrapper;
}

function previewIconNode(icon, fallback = "•") {
	if (!icon) return null;
	const name = String(icon).trim();
	if (!name) return null;
	if (/^https?:\/\//i.test(name) || /^data:image\//i.test(name)) {
		return el("img", {
			class: "pv-icon-img",
			src: previewSrc(name) || name,
			alt: "",
		});
	}
	const match = /^([a-z0-9-]+):([a-z0-9-]+)$/i.exec(name);
	if (match) {
		const placeholder = el("span", {
			class: "pv-icon-text",
			text: fallback || "•",
		});
		const img = el("img", {
			class: "pv-icon-img",
			alt: "",
		});
		img.addEventListener("load", () => {
			placeholder.replaceWith(img);
		});
		img.src = `https://api.iconify.design/${encodeURIComponent(match[1])}/${encodeURIComponent(match[2])}.svg`;
		return placeholder;
	}
	return el("span", { class: "pv-icon-text", text: name });
}

function rewritePreviewContent(root) {
	for (const img of root.querySelectorAll("img")) {
		const original = img.getAttribute("src") || "";
		const mapped = previewSrc(original);
		if (mapped) {
			img.setAttribute("src", mapped);
		} else if (original) {
			img.replaceWith(
				el("span", {
					class: "pv-image-missing",
					text: `[图片：${img.getAttribute("alt") || original}]`,
				}),
			);
		}
	}
	for (const link of root.querySelectorAll("a[href]")) {
		const href = link.getAttribute("href") || "";
		if (/^(https?:|mailto:|tel:|#)/i.test(href)) continue;
		link.setAttribute("title", `预览中不跳转：${href}`);
		link.setAttribute("href", "#");
	}
}

function createArticlePreviewView(site, mode) {
	const surface = buildPreviewSurface(site, mode, "article-preview");
	const cover = el("div", { class: "article-preview-cover", hidden: true });
	const sheet = el("div", { class: "article-preview-sheet no-cover" });
	const badges = el("div", { class: "article-preview-badges", hidden: true });
	const title = el("h1", {
		class: "article-preview-title",
		text: "未填写标题",
	});
	const meta = el("div", { class: "article-preview-meta" });
	const desc = el("p", { class: "article-preview-desc", hidden: true });
	const content = el("div", { class: "preview-prose" });
	sheet.append(badges, title, meta, desc, content);
	surface.append(
		cover,
		sheet,
		el("div", { class: "article-preview-footer", text: "— 预览结束 —" }),
	);

	const setMeta = (post, previewResult = null) => {
		const coverSrc = post.image ? previewSrc(post.image) : null;
		cover.hidden = !coverSrc;
		cover.style.backgroundImage = coverSrc
			? `url(${JSON.stringify(coverSrc)})`
			: "";
		sheet.classList.toggle("has-cover", Boolean(coverSrc));
		sheet.classList.toggle("no-cover", !coverSrc);
		badges.replaceChildren();
		if (post.draft) {
			badges.append(el("span", { class: "pv-badge", text: "草稿" }));
		}
		if (post.hidden) {
			badges.append(el("span", { class: "pv-badge neutral", text: "隐藏" }));
		}
		if (post.pinned) {
			badges.append(el("span", { class: "pv-badge accent", text: "置顶" }));
		}
		if (post.category) {
			badges.append(
				el("span", { class: "pv-badge accent", text: post.category }),
			);
		}
		for (const tag of post.tags || []) {
			badges.append(el("span", { class: "pv-badge", text: `#${tag}` }));
		}
		badges.hidden = !badges.childNodes.length;
		title.textContent = post.title || "未填写标题";
		const metaParts = [post.published || "未设置日期"];
		if (post.lang) metaParts.push(post.lang);
		if (previewResult?.readingMinutes) {
			metaParts.push(`${previewResult.readingMinutes} 分钟阅读`);
		}
		if (previewResult?.wordCount) {
			metaParts.push(`${previewResult.wordCount} 字`);
		}
		meta.textContent = metaParts.join(" · ");
		desc.hidden = !post.description;
		desc.textContent = post.description || "";
	};

	const setHtml = (html) => {
		content.replaceChildren();
		if (html) {
			content.innerHTML = html;
			rewritePreviewContent(content);
		} else {
			content.append(el("div", { class: "pv-empty", text: "暂无正文内容" }));
		}
	};

	return { surface, content, setMeta, setHtml };
}

function buildArticlePreview(post, previewResult, site, mode) {
	const view = createArticlePreviewView(site, mode);
	view.setMeta(post, previewResult);
	view.setHtml(previewResult.html);
	return view.surface;
}

async function openArticlePreview(post) {
	const { bodyEl, toolbarHost } = openPreviewModal({
		title: "文章预览",
		subtitle: "使用当前编辑内容渲染，未保存草稿也可预览；不会写入仓库",
		className: "article-preview-dialog",
	});
	bodyEl.append(
		el("div", { class: "loading-inline", text: "正在渲染文章预览…" }),
	);
	try {
		const result = await api("/api/preview/article", {
			method: "POST",
			body: { content: post.content || "" },
		});
		const site = state.settings.site || {};
		const mode = resolvedSiteMode(site);
		const surface = buildArticlePreview(post, result, site, mode);
		bodyEl.replaceChildren(surface);
		toolbarHost.prepend(buildPreviewModeToggle(surface, mode));
	} catch (error) {
		bodyEl.replaceChildren(
			el("div", { class: "empty-state", text: `预览失败：${error.message}` }),
		);
	}
}

async function previewPostFromList(path) {
	try {
		const { post } = await api(`/api/post?path=${encodeURIComponent(path)}`);
		await openArticlePreview(post);
	} catch (error) {
		toast(error.message, "error", 5500);
	}
}

function announcementTypeColor(type) {
	return (
		{
			info: "#38bdf8",
			warning: "#f59e0b",
			success: "#10b981",
			error: "#ef4444",
		}[type] || "var(--pv-accent)"
	);
}

function buildAnnouncementCard(config = {}) {
	const card = el("div", { class: "pv-announcement" });
	card.style.borderLeftColor = announcementTypeColor(config.type);
	if (config.closable !== false) {
		card.append(el("span", { class: "pv-announcement-close", text: "×" }));
	}
	const head = el("div", { class: "pv-announcement-head" });
	const icon = previewIconNode(config.icon, config.title || "公告");
	if (icon) head.append(icon);
	if (config.title) head.append(el("strong", { text: config.title }));
	if (head.childNodes.length) card.append(head);
	if (config.content) {
		card.append(
			el("div", { class: "pv-announcement-content", text: config.content }),
		);
	}
	if (config.link?.enable && config.link?.text) {
		card.append(
			el("span", {
				class: "pv-announcement-link",
				text: `${config.link.text} →`,
			}),
		);
	}
	return card;
}

function buildSitePreviewNavbar(site) {
	const align = site?.navbar?.menuAlign === "left" ? "left" : "center";
	const navbar = el("header", { class: "pv-navbar" });
	const inner = el("div", {
		class:
			`pv-navbar-inner align-${align} ${site?.navbar?.widthFull ? "full" : ""}`.trim(),
	});
	const brand = el("div", { class: "pv-brand" });
	brand.append(
		previewLogoNode(site),
		el("span", {
			class: "pv-brand-title",
			text: site?.navbar?.title || site?.title || "站点标题",
		}),
	);
	const menu = el("div", { class: "pv-menu" });
	for (const item of ["首页", "文章", "分类", "标签", "友链", "关于"]) {
		menu.append(
			el("span", {
				class: item === "首页" ? "active" : "",
				text: item,
			}),
		);
	}
	inner.append(brand, menu);
	navbar.append(inner);
	return navbar;
}

function buildSitePreviewHero(site, wallpaper) {
	const mode = wallpaper?.mode || "banner";
	if (mode === "none") return el("div", { class: "pv-hero-none" });
	const hero = el("section", { class: `pv-hero pv-hero-${mode}` });
	const src =
		firstPreviewImage(wallpaper?.src?.desktop) ||
		firstPreviewImage(wallpaper?.src?.mobile);
	if (src) {
		hero.style.backgroundImage = `linear-gradient(rgba(8, 20, 16, 0.28), rgba(8, 20, 16, 0.38)), url(${JSON.stringify(src)})`;
	}
	const homeText = wallpaper?.common?.homeText || {};
	if (homeText.enable !== false) {
		const content = el("div", { class: "pv-hero-content" });
		if (mode === "overlay") content.classList.add("overlay-card");
		content.append(
			el("h1", {
				class: "pv-hero-title",
				text: homeText.title || site?.title || "站点标题",
			}),
		);
		const subtitle = Array.isArray(homeText.subtitle)
			? homeText.subtitle[0]
			: homeText.subtitle;
		if (subtitle) {
			content.append(el("p", { class: "pv-hero-subtitle", text: subtitle }));
		}
		if (
			homeText.linksEnable !== false &&
			Array.isArray(homeText.links) &&
			homeText.links.length
		) {
			const links = el("div", { class: "pv-hero-links" });
			for (const link of homeText.links.slice(0, 4)) {
				const item = el("span", { class: "pv-hero-link" });
				const icon = previewIconNode(link.icon, link.name || "•");
				if (icon) item.append(icon);
				if (link.showName !== false && link.name) {
					item.append(el("span", { text: link.name }));
				}
				links.append(item);
			}
			content.append(links);
		}
		hero.append(content);
	}
	return hero;
}

function buildPreviewPostCard(item, site, metaCfg, statsCfg) {
	const layout = site?.postListLayout?.defaultMode === "grid" ? "grid" : "list";
	const hasCover = Boolean(item.image);
	const card = el("article", {
		class:
			`pv-post-card ${hasCover ? "has-cover" : "no-cover"} ${site?.card?.border ? "card-border" : ""} ${site?.card?.followTheme ? "follow-theme" : ""}`.trim(),
	});
	const cover = el("div", { class: "pv-post-cover" });
	const coverSrc = firstPreviewImage(item.image);
	if (coverSrc) {
		cover.style.backgroundImage = `url(${JSON.stringify(coverSrc)})`;
	} else {
		cover.classList.add("placeholder");
		cover.append(el("span", { text: item.category || "文章" }));
	}
	const content = el("div", { class: "pv-post-content" });
	content.append(el("h3", { class: "pv-post-title", text: item.title }));
	const meta = el("div", { class: "pv-post-meta" });
	if (metaCfg.showPublished !== false) {
		meta.append(el("span", { text: item.published || "未设置日期" }));
	}
	if (metaCfg.showCategory !== false && item.category) {
		meta.append(el("span", { text: item.category }));
	}
	if (metaCfg.showTags !== false && metaCfg.tagCount !== 0) {
		const tags =
			metaCfg.tagCount > 0 ? item.tags.slice(0, metaCfg.tagCount) : item.tags;
		for (const tag of tags) {
			meta.append(el("span", { class: "pv-tag", text: `#${tag}` }));
		}
	}
	content.append(meta);
	const desc = el("p", { class: "pv-post-desc", text: item.description });
	const lines = Number(site?.postListLayout?.descriptionLines);
	if (Number.isFinite(lines) && lines > 0) {
		desc.style.setProperty("-webkit-line-clamp", String(lines));
	}
	content.append(desc);
	const stats = el("div", { class: "pv-post-stats" });
	if (statsCfg.showWords) stats.append(el("span", { text: "约 1200 字" }));
	if (statsCfg.showReadingTime) stats.append(el("span", { text: "约 5 分钟" }));
	if (stats.childNodes.length) content.append(stats);
	if (site?.postListLayout?.tagsPosition === "bottom" && item.tags?.length) {
		const bottom = el("div", {
			class: `pv-post-bottom-tags ${site.postListLayout.tagsBottomStyle === "text" ? "text" : "chip"}`,
		});
		for (const tag of item.tags.slice(0, 5)) {
			bottom.append(el("span", { text: `#${tag}` }));
		}
		content.append(bottom);
	}
	const inner = el("div", { class: "pv-post-inner" });
	if (layout === "grid" || hasCover) {
		if (layout === "list" && site?.postListLayout?.coverPosition === "left") {
			inner.append(cover, content);
		} else if (layout === "list") {
			inner.append(content, cover);
		} else {
			inner.append(cover, content);
		}
	} else {
		inner.append(content);
	}
	card.append(inner);
	return card;
}

function buildSitePreviewMain(site, announcement) {
	const main = el("main", { class: "pv-main" });
	if (announcement && (announcement.title || announcement.content)) {
		main.append(buildAnnouncementCard(announcement));
	}
	if (site?.categoryBar) {
		const bar = el("div", { class: "pv-category-bar" });
		for (const name of ["全部", "技术", "生活", "随笔"]) {
			bar.append(
				el("span", {
					class:
						`pv-category ${name === "全部" ? "active" : ""} ${site.categoryStyle === "pill" ? "pill" : ""}`.trim(),
					text: name,
				}),
			);
		}
		main.append(bar);
	}
	const layout = site?.postListLayout?.defaultMode === "grid" ? "grid" : "list";
	const list = el("div", {
		class: `pv-post-list pv-post-list-${layout} cover-${site?.postListLayout?.coverPosition === "left" ? "left" : "right"}`,
	});
	const samples = state.posts?.length
		? state.posts.slice(0, 4).map((post) => ({
				title: post.title || "未命名文章",
				description:
					post.description ||
					"这里展示文章摘要的排版效果，实际内容以文章描述为准。",
				category: post.category || "技术",
				tags: (post.tags || []).slice(0, 3),
				published: post.published || "2026-12-20",
				image: post.image || "",
			}))
		: [
				{
					title: "示例文章标题",
					description:
						"这里是文章摘要的预览效果，可以在文章管理中查看真实文章。",
					category: "技术",
					tags: ["Astro", "Firefly"],
					published: currentDateString(),
					image: "",
				},
				{
					title: "第二篇示例文章",
					description:
						"列表与网格布局、封面位置、标签位置都会跟随站点设置变化。",
					category: "生活",
					tags: ["随笔"],
					published: currentDateString(),
					image: "",
				},
			];
	const metaCfg = site?.postListLayout?.meta || {};
	const statsCfg = site?.postListLayout?.stats || {};
	for (const item of samples) {
		list.append(buildPreviewPostCard(item, site, metaCfg, statsCfg));
	}
	main.append(list);
	return main;
}

function openSitePreview() {
	const site = structuredClone(
		state.settingsDraft.site || state.settings.site || {},
	);
	const wallpaper = structuredClone(
		state.settingsDraft.wallpaper || state.settings.wallpaper || {},
	);
	const announcement =
		state.settingsDraft.announcement || state.settings.announcement;
	const mode = resolvedSiteMode(site);
	const { bodyEl, toolbarHost } = openPreviewModal({
		title: "站点首页预览",
		subtitle: "使用当前编辑中的设置（亮/暗模式与资源实时切换），不会修改仓库",
		className: "site-preview-dialog",
	});
	const surface = buildPreviewSurface(site, mode, "site-preview", wallpaper);
	surface.append(buildSitePreviewNavbar(site));
	surface.append(buildSitePreviewHero(site, wallpaper));
	surface.append(buildSitePreviewMain(site, announcement));
	surface.append(
		el("footer", {
			class: "pv-footer",
			text: `© ${new Date().getFullYear()} ${site?.title || "我的博客"} · 预览效果`,
		}),
	);
	bodyEl.replaceChildren(surface);
	toolbarHost.prepend(buildPreviewModeToggle(surface, mode));
}

function openAnnouncementPreview() {
	const config =
		state.settingsDraft.announcement || state.settings.announcement || {};
	const site = state.settings.site || {};
	const mode = resolvedSiteMode(site);
	const { bodyEl, toolbarHost } = openPreviewModal({
		title: "公告预览",
		subtitle: "使用当前编辑中的公告配置",
		className: "site-preview-dialog",
	});
	const surface = buildPreviewSurface(site, mode, "site-preview");
	const wrap = el("div", { class: "pv-widget-wrap" });
	wrap.append(buildAnnouncementCard(config));
	surface.append(wrap);
	bodyEl.replaceChildren(surface);
	toolbarHost.prepend(buildPreviewModeToggle(surface, mode));
}

function openProfilePreview() {
	const profile = state.settingsDraft.profile || state.settings.profile || {};
	const site = state.settings.site || {};
	const mode = resolvedSiteMode(site);
	const { bodyEl, toolbarHost } = openPreviewModal({
		title: "个人资料预览",
		subtitle: "使用当前编辑中的个人资料",
		className: "site-preview-dialog",
	});
	const surface = buildPreviewSurface(site, mode, "site-preview");
	const avatarSrc = profile.avatar ? previewSrc(profile.avatar) : null;
	const avatar = el("div", { class: "pv-profile-avatar" });
	const fallbackInitial = (profile.name || "?").trim().charAt(0) || "?";
	if (avatarSrc) {
		const avatarImg = el("img", {
			src: avatarSrc,
			alt: profile.name || "头像",
		});
		avatarImg.addEventListener("error", () => {
			avatarImg.replaceWith(el("span", { text: fallbackInitial }));
		});
		avatar.append(avatarImg);
	} else {
		avatar.append(el("span", { text: fallbackInitial }));
	}
	const info = el("div", { class: "pv-profile-info" });
	info.append(
		el("h2", { text: profile.name || "未填写名字" }),
		el("p", { class: "pv-profile-bio", text: profile.bio || "暂无简介" }),
	);
	const links = el("div", { class: "pv-profile-links" });
	for (const link of profile.links || []) {
		const item = el("span", { class: "pv-profile-link" });
		const icon = previewIconNode(link.icon, link.name || "•");
		if (icon) item.append(icon);
		if (link.showName !== false && link.name) {
			item.append(el("span", { text: link.name }));
		}
		links.append(item);
	}
	if (links.childNodes.length) info.append(links);
	const card = el("div", { class: "pv-profile-card" }, avatar, info);
	const wrap = el("div", { class: "pv-widget-wrap" });
	wrap.append(card);
	surface.append(wrap);
	bodyEl.replaceChildren(surface);
	toolbarHost.prepend(buildPreviewModeToggle(surface, mode));
}

function openFooterPreview() {
	const html = state.settingsDraft.footer ?? state.settings.footer ?? "";
	const site = state.settings.site || {};
	const mode = resolvedSiteMode(site);
	const hue = previewHue(site, adminActiveThemeSettings().wallpaper);
	const { bodyEl, toolbarHost } = openPreviewModal({
		title: "页脚 HTML 预览",
		subtitle: "沙盒渲染，不执行脚本",
		className: "site-preview-dialog",
	});
	const surface = buildPreviewSurface(
		site,
		mode,
		"site-preview footer-preview",
	);
	const frame = el("iframe", {
		class: "pv-footer-frame",
		title: "页脚预览",
		sandbox: "",
	});
	const textColor = mode === "dark" ? "#95a89f" : "#64726b";
	frame.setAttribute(
		"srcdoc",
		`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:transparent;}body{padding:20px;font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.7;color:${textColor};text-align:center;}a{color:hsl(${hue} 65% 42%);}img{max-width:100%;}</style></head><body>${html}</body></html>`,
	);
	surface.append(frame);
	bodyEl.replaceChildren(surface);
	toolbarHost.prepend(buildPreviewModeToggle(surface, mode));
}

function openSettingsPreview(key) {
	if (key === "site" || key === "wallpaper") {
		openSitePreview();
		return;
	}
	if (key === "announcement") {
		openAnnouncementPreview();
		return;
	}
	if (key === "profile") {
		openProfilePreview();
		return;
	}
	if (key === "footer") {
		openFooterPreview();
	}
}

// ── Posts ─────────────────────────────────────────────

function currentDateString() {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
}

function collectTaxonomy(draft = null) {
	const categories = new Map();
	const tags = new Map();
	for (const post of state.posts || []) {
		const category = String(post.category || "").trim();
		if (category) categories.set(category, (categories.get(category) || 0) + 1);
		for (const tag of post.tags || []) {
			const value = String(tag || "")
				.trim()
				.replace(/^#/, "");
			if (value) tags.set(value, (tags.get(value) || 0) + 1);
		}
	}
	if (draft) {
		const category = String(draft.category || "").trim();
		if (category) categories.set(category, categories.get(category) || 1);
		for (const tag of draft.tags || []) {
			const value = String(tag || "")
				.trim()
				.replace(/^#/, "");
			if (value) tags.set(value, tags.get(value) || 1);
		}
	}
	const sortEntries = (map) =>
		[...map.entries()]
			.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN"))
			.map(([name]) => name);
	return { categories: sortEntries(categories), tags: sortEntries(tags) };
}

function createCategoryEditor(draft, onChange) {
	const taxonomy = collectTaxonomy(draft);
	const input = el("input", {
		type: "text",
		value: draft.category || "",
		placeholder: "选择已有分类或输入新分类",
		list: "post-category-suggestions",
	});
	const datalist = el("datalist", { id: "post-category-suggestions" });
	for (const category of taxonomy.categories) {
		datalist.append(el("option", { value: category }));
	}
	const suggestions = el("div", { class: "taxonomy-suggestions" });
	const renderSuggestions = () => {
		suggestions.replaceChildren();
		const current = String(draft.category || "").trim();
		const items = taxonomy.categories.filter((item) => item !== current);
		if (!items.length) return;
		suggestions.append(
			el("span", { class: "suggest-label", text: "已有分类" }),
		);
		for (const category of items) {
			suggestions.append(
				el("button", {
					type: "button",
					class: "taxonomy-chip",
					title: `选择分类 ${category}`,
					text: category,
					on: {
						click: () => {
							draft.category = category;
							input.value = category;
							renderSuggestions();
							onChange();
						},
					},
				}),
			);
		}
	};
	input.addEventListener("input", () => {
		draft.category = input.value.trim();
		renderSuggestions();
		onChange();
	});
	input.addEventListener("change", () => {
		const value = input.value.trim();
		if (value && !taxonomy.categories.includes(value)) {
			taxonomy.categories.unshift(value);
			renderSuggestions();
		}
	});
	renderSuggestions();
	return el("div", { class: "taxonomy-editor" }, input, datalist, suggestions);
}

function createTagsEditor(draft, onChange) {
	if (!Array.isArray(draft.tags)) draft.tags = [];
	const taxonomy = collectTaxonomy(draft);
	const chips = el("div", { class: "tag-chips" });
	const input = el("input", {
		type: "text",
		placeholder: "输入标签后按 Enter 或逗号添加",
		list: "post-tag-suggestions",
	});
	const datalist = el("datalist", { id: "post-tag-suggestions" });
	for (const tag of taxonomy.tags) {
		datalist.append(el("option", { value: tag }));
	}
	const suggestions = el("div", { class: "taxonomy-suggestions" });
	const addTag = (raw) => {
		const value = String(raw || "")
			.trim()
			.replace(/^#/, "");
		if (!value) return;
		if (!taxonomy.tags.includes(value)) taxonomy.tags.unshift(value);
		if (!draft.tags.includes(value)) {
			draft.tags.push(value);
			render();
			onChange();
		}
		input.value = "";
	};
	const removeTag = (tag) => {
		draft.tags = draft.tags.filter((item) => item !== tag);
		render();
		onChange();
	};
	const render = () => {
		chips.replaceChildren();
		for (const tag of draft.tags) {
			chips.append(
				el(
					"span",
					{ class: "tag-chip" },
					el("span", { text: tag }),
					el("button", {
						type: "button",
						class: "tag-remove",
						title: `移除标签 ${tag}`,
						text: "×",
						on: { click: () => removeTag(tag) },
					}),
				),
			);
		}
		suggestions.replaceChildren();
		const unselected = taxonomy.tags.filter((tag) => !draft.tags.includes(tag));
		if (!unselected.length) return;
		suggestions.append(
			el("span", { class: "suggest-label", text: "已有标签" }),
		);
		for (const tag of unselected) {
			suggestions.append(
				el("button", {
					type: "button",
					class: "taxonomy-chip",
					title: `添加标签 ${tag}`,
					text: `#${tag}`,
					on: { click: () => addTag(tag) },
				}),
			);
		}
	};
	input.addEventListener("keydown", (event) => {
		if (event.key === "Enter" || event.key === "," || event.key === "，") {
			event.preventDefault();
			addTag(input.value);
		} else if (event.key === "Backspace" && !input.value && draft.tags.length) {
			draft.tags = draft.tags.slice(0, -1);
			render();
			onChange();
		}
	});
	input.addEventListener("input", () => {
		if (!/[,，]/.test(input.value)) return;
		const parts = input.value.split(/[,，]/);
		input.value = parts.pop() || "";
		for (const part of parts) addTag(part);
	});
	render();
	return el(
		"div",
		{ class: "taxonomy-editor tag-editor" },
		el("div", { class: "tag-input-row" }, chips, input),
		datalist,
		suggestions,
	);
}

function startCreatePost() {
	state.postMode = "create";
	state.currentPost = null;
	state.postDraft = {
		path: "",
		title: "",
		slug: "",
		published: currentDateString(),
		description: "",
		image: "",
		tags: [],
		category: "",
		pinned: false,
		draft: false,
		hidden: false,
		lang: "",
		content: "",
	};
	renderContent();
}

async function openPostEditor(path) {
	state.postMode = "edit";
	state.postLoading = true;
	state.currentPost = null;
	state.postDraft = null;
	renderContent();
	try {
		const { post } = await api(`/api/post?path=${encodeURIComponent(path)}`);
		state.currentPost = post;
		state.postDraft = {
			...post,
			tags: [...(post.tags || [])],
		};
		state.postLoading = false;
		renderContent();
	} catch (error) {
		state.postMode = null;
		state.postLoading = false;
		toast(error.message, "error", 5500);
		renderContent();
	}
}

async function deletePost(path, title) {
	if (
		!window.confirm(
			`确定删除文章「${title || path}」？会同时从 GitHub 删除对应文件。`,
		)
	) {
		return;
	}
	try {
		const result = await api(`/api/post?path=${encodeURIComponent(path)}`, {
			method: "DELETE",
		});
		applySyncResult(result.sync, { silentSuccess: true });
		state.posts = (await api("/api/posts")).posts;
		updateNavCounts();
		state.postMode = null;
		state.currentPost = null;
		state.postDraft = null;
		renderContent();
		toast(
			"文章已删除，已加入同步列表",
			"warn",
			10000,
			result.undoToken
				? {
						label: "撤回",
						onClick: () => performUndo(result.undoToken),
					}
				: null,
		);
	} catch (error) {
		toast(error.message, "error", 6000);
	}
}

function postBadge(text, cls = "") {
	return el("span", { class: `badge ${cls}`.trim(), text });
}

function renderPosts() {
	if (state.postMode) return renderPostEditor();
	const panel = el("div", { class: "panel posts-panel" });
	const listHost = el("div", { class: "post-list-host" });
	const countNode = el("span", { class: "post-count muted small" });
	const categories = [
		...new Set(
			state.posts.map((post) => (post.category || "").trim()).filter(Boolean),
		),
	].sort((a, b) => a.localeCompare(b, "zh-CN"));

	const updateList = () => {
		const query = state.postQuery.trim().toLowerCase();
		const filtered = state.posts.filter((post) => {
			if (state.postStatus === "published" && (post.hidden || post.draft)) {
				return false;
			}
			if (state.postStatus === "hidden" && !post.hidden) return false;
			if (
				state.postCategory !== "all" &&
				(post.category || "").trim() !== state.postCategory
			) {
				return false;
			}
			if (!query) return true;
			return [
				post.title || "",
				post.path || "",
				post.category || "",
				...(post.tags || []),
			]
				.join(" ")
				.toLowerCase()
				.includes(query);
		});
		countNode.textContent = `${filtered.length} / ${state.posts.length} 篇`;
		const list = el("div", { class: "post-list" });
		if (!state.posts.length) {
			list.append(
				el("div", {
					class: "empty-state",
					text: "还没有文章，点击右上角新建一篇吧。",
				}),
			);
		} else if (!filtered.length) {
			list.append(
				el("div", {
					class: "empty-state",
					text: "没有找到匹配的文章，试试调整搜索词或筛选条件。",
				}),
			);
		} else {
			for (const post of filtered) {
				const badges = [];
				if (post.draft) badges.push(postBadge("草稿", "neutral"));
				if (post.hidden) badges.push(postBadge("隐藏", "neutral"));
				if (post.pinned) badges.push(postBadge("置顶", "green"));
				const titleLine = el(
					"div",
					{ class: "post-title-line" },
					el("div", {
						class: "post-title",
						text: post.title || "(无标题)",
					}),
					...badges,
				);
				const meta = el(
					"div",
					{ class: "post-meta" },
					el("span", {
						class: "post-date",
						text: post.published || "未设置日期",
					}),
					post.category
						? el("span", {
								class: "post-category",
								text: post.category,
							})
						: null,
					...(post.tags || [])
						.slice(0, 3)
						.map((tag) => el("span", { class: "post-tag", text: `#${tag}` })),
				);
				const main = el(
					"div",
					{ class: "post-main" },
					titleLine,
					meta,
					el("div", { class: "post-pathline", text: post.path }),
				);
				const actions = el(
					"div",
					{ class: "actions post-actions" },
					el("button", {
						type: "button",
						class: "btn small",
						text: "预览",
						on: { click: () => previewPostFromList(post.path) },
					}),
					el("button", {
						type: "button",
						class: "btn small",
						text: "编辑",
						on: { click: () => openPostEditor(post.path) },
					}),
					el("button", {
						type: "button",
						class: "btn small danger",
						text: "删除",
						on: { click: () => deletePost(post.path, post.title) },
					}),
				);
				list.append(el("div", { class: "post-item" }, main, actions));
			}
		}
		listHost.replaceChildren(list);
	};

	const searchInput = el("input", {
		type: "search",
		class: "post-search-input",
		placeholder: "搜索标题、文件名、分类或标签…",
		value: state.postQuery,
		"aria-label": "搜索文章",
	});
	searchInput.addEventListener("input", () => {
		state.postQuery = searchInput.value;
		updateList();
	});

	const statusButtons = new Map();
	const statusChips = el("div", { class: "filter-chips" });
	for (const [value, label] of [
		["all", "全部"],
		["published", "已发布"],
		["hidden", "隐藏"],
	]) {
		const button = el("button", {
			type: "button",
			class: "filter-chip",
			text: label,
		});
		button.classList.toggle("active", state.postStatus === value);
		button.addEventListener("click", () => {
			state.postStatus = value;
			for (const [key, node] of statusButtons) {
				node.classList.toggle("active", key === value);
			}
			updateList();
		});
		statusButtons.set(value, button);
		statusChips.append(button);
	}

	const categorySelect = el("select", {
		class: "post-filter-select",
		"aria-label": "按分类筛选",
	});
	categorySelect.append(el("option", { value: "all", text: "全部分类" }));
	for (const category of categories) {
		categorySelect.append(el("option", { value: category, text: category }));
	}
	if (!categories.includes(state.postCategory)) {
		state.postCategory = "all";
	}
	categorySelect.value = state.postCategory;
	categorySelect.addEventListener("change", () => {
		state.postCategory = categorySelect.value;
		updateList();
	});

	const toolbar = el(
		"div",
		{ class: "posts-toolbar" },
		el("div", { class: "post-search" }, searchInput),
		statusChips,
		categorySelect,
		countNode,
		el("button", {
			type: "button",
			class: "btn primary",
			text: "＋ 新建文章",
			on: { click: startCreatePost },
		}),
	);
	updateList();
	panel.append(toolbar, listHost);
	return panel;
}

function postField(label, keyLabel, control, hint) {
	return el(
		"div",
		{ class: "field" },
		el(
			"div",
			{ class: "field-label" },
			el("span", { text: label }),
			keyLabel ? el("code", { class: "key", text: keyLabel }) : null,
		),
		control,
		hint ? el("div", { class: "hint", text: hint }) : null,
	);
}

function renderPostEditor() {
	if (state.postLoading) {
		return el("div", { class: "panel loading-inline", text: "正在加载文章…" });
	}
	const isCreate = state.postMode === "create";
	const draft = state.postDraft;
	const buildPayload = () => {
		const payload = {
			title: draft.title,
			slug: draft.slug,
			published: draft.published,
			description: draft.description,
			image: draft.image,
			category: draft.category,
			tags: [...(draft.tags || [])],
			pinned: Boolean(draft.pinned),
			draft: Boolean(draft.draft),
			hidden: Boolean(draft.hidden),
			lang: draft.lang,
			content: draft.content,
		};
		if (isCreate) payload.path = draft.path;
		return payload;
	};

	const livePreviewSite = state.settings.site || {};
	const livePreviewMode = resolvedSiteMode(livePreviewSite);
	const livePreviewView = createArticlePreviewView(
		livePreviewSite,
		livePreviewMode,
	);
	let livePreviewStats = null;
	let livePreviewTimer = null;
	let livePreviewSeq = 0;
	const livePreviewStatus = el("span", {
		class: "live-preview-status",
		text: "正在渲染…",
	});
	const livePreviewPanel = el(
		"div",
		{ class: "live-preview-panel" },
		el(
			"div",
			{ class: "live-preview-head" },
			el(
				"div",
				{},
				el("strong", { text: "实时预览" }),
				el("div", {
					class: "muted small",
					text: "跟随左侧内容自动更新",
				}),
			),
			el(
				"div",
				{ class: "live-preview-controls" },
				livePreviewStatus,
				buildPreviewModeToggle(livePreviewView.surface, livePreviewMode),
			),
		),
		el("div", { class: "live-preview-body" }, livePreviewView.surface),
	);
	const refreshLivePreviewMeta = () => {
		livePreviewView.setMeta(buildPayload(), livePreviewStats);
	};
	const requestLivePreview = async () => {
		const seq = ++livePreviewSeq;
		const content = draft.content || "";
		livePreviewStatus.textContent = "更新中…";
		livePreviewStatus.dataset.state = "updating";
		try {
			const result = await api("/api/preview/article", {
				method: "POST",
				body: { content },
			});
			if (seq !== livePreviewSeq) return;
			livePreviewStats = {
				wordCount: result.wordCount,
				readingMinutes: result.readingMinutes,
			};
			livePreviewView.setHtml(result.html);
			refreshLivePreviewMeta();
			livePreviewStatus.textContent = result.wordCount
				? `已更新 · ${result.wordCount} 字`
				: "已更新";
			livePreviewStatus.dataset.state = "ready";
		} catch (error) {
			if (seq !== livePreviewSeq) return;
			livePreviewStatus.textContent = `预览失败：${error.message}`;
			livePreviewStatus.dataset.state = "error";
		}
	};
	const scheduleLivePreview = (delayMs = 280) => {
		clearTimeout(livePreviewTimer);
		livePreviewStatus.textContent = "等待输入…";
		livePreviewStatus.dataset.state = "idle";
		livePreviewTimer = setTimeout(() => requestLivePreview(), delayMs);
	};
	refreshLivePreviewMeta();
	livePreviewView.setHtml("");

	const articleUrlPreview = el("code", { class: "post-url-value" });
	const copyUrlBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "复制链接",
	});
	const updateArticleUrl = () => {
		const rawSlug =
			String(draft.slug || "").trim() ||
			String(draft.path || "")
				.trim()
				.replace(/\.md$/i, "")
				.split("/")
				.filter(Boolean)
				.pop() ||
			"<slug>";
		const siteUrl = String(state.settings?.site?.site_url || "").replace(
			/\/$/,
			"",
		);
		const path = `/posts/${rawSlug}/`;
		articleUrlPreview.textContent = siteUrl ? `${siteUrl}${path}` : path;
		copyUrlBtn.dataset.url = siteUrl ? `${siteUrl}${path}` : path;
	};
	copyUrlBtn.addEventListener("click", async () => {
		const url = copyUrlBtn.dataset.url || articleUrlPreview.textContent || "";
		try {
			await navigator.clipboard.writeText(url);
			toast("文章链接已复制", "ok", 2200);
		} catch {
			toast(url, "warn", 4200);
		}
	});
	const pathInput = el("input", {
		type: "text",
		value: draft.path,
		readOnly: !isCreate,
		placeholder: "例如 my-new-post 或 guide/my-new-post",
		on: {
			input: (event) => {
				draft.path = event.target.value;
				updateArticleUrl();
			},
		},
	});
	const titleInput = el("input", {
		type: "text",
		value: draft.title,
		placeholder: "文章标题",
		on: {
			input: (event) => {
				draft.title = event.target.value;
			},
		},
	});
	const slugInput = el("input", {
		type: "text",
		value: draft.slug,
		placeholder: "留空则按文件路径生成",
		on: {
			input: (event) => {
				draft.slug = event.target.value;
				updateArticleUrl();
			},
		},
	});
	updateArticleUrl();
	const publishedInput = el("input", {
		type: "date",
		value: draft.published,
		on: {
			input: (event) => {
				draft.published = event.target.value;
			},
		},
	});
	const categoryEditor = createCategoryEditor(draft, refreshLivePreviewMeta);
	const tagEditor = createTagsEditor(draft, refreshLivePreviewMeta);
	const langInput = el("input", {
		type: "text",
		value: draft.lang,
		placeholder: "留空即可",
		on: {
			input: (event) => {
				draft.lang = event.target.value;
			},
		},
	});
	const descriptionInput = el("textarea", {
		rows: 2,
		value: draft.description,
		on: {
			input: (event) => {
				draft.description = event.target.value;
			},
		},
	});
	const { container: imageControl } = createImageStringControl(
		draft.image,
		(value) => {
			draft.image = value;
			refreshLivePreviewMeta();
		},
		{
			optimizeProfile: IMAGE_OPTIMIZATION_PROFILES.articleCover,
			uploadHint:
				"封面图已上传（文章封面已自动优化，已加入同步列表），请点击「保存文章」后生效",
		},
	);
	const pinnedCheck = el("input", {
		type: "checkbox",
		checked: Boolean(draft.pinned),
		on: {
			change: (event) => {
				draft.pinned = event.target.checked;
			},
		},
	});
	const draftCheck = el("input", {
		type: "checkbox",
		checked: Boolean(draft.draft),
		on: {
			change: (event) => {
				draft.draft = event.target.checked;
			},
		},
	});
	const hiddenCheck = el("input", {
		type: "checkbox",
		checked: Boolean(draft.hidden),
		on: {
			change: (event) => {
				draft.hidden = event.target.checked;
			},
		},
	});
	const contentArea = el("textarea", {
		class: "code",
		rows: 24,
		value: draft.content,
		on: {
			input: (event) => {
				draft.content = event.target.value;
			},
		},
	});
	const contentFileInput = el("input", {
		type: "file",
		accept: "image/*",
		hidden: true,
	});
	const insertImageBtn = el("button", {
		type: "button",
		class: "md-tool-btn",
		text: "图片",
		title: "上传并插入图片（也支持粘贴或拖拽图片）",
	});
	insertImageBtn.addEventListener("mousedown", (event) =>
		event.preventDefault(),
	);
	insertImageBtn.addEventListener("click", () => contentFileInput.click());

	const insertUploadedImageFile = async (file, range = null) => {
		if (!file) return;
		const initialStart =
			range?.start ?? contentArea.selectionStart ?? draft.content.length;
		const initialEnd = range?.end ?? contentArea.selectionEnd ?? initialStart;
		insertImageBtn.disabled = true;
		try {
			const prepared = await prepareUploadFile(file, {
				profile: IMAGE_OPTIMIZATION_PROFILES.articleContent,
				title: "插入正文图片",
			});
			if (!prepared) return;
			const media = await uploadLocalFile(prepared, { silentSuccess: true });
			const alt = prepared.name.replace(/\.[^.]+$/, "");
			const snippet = `![${alt}](${media.publicUrl})`;
			const currentLength = draft.content.length;
			const start = Math.min(initialStart, currentLength);
			const end = Math.max(start, Math.min(initialEnd, currentLength));
			const next =
				draft.content.slice(0, start) + snippet + draft.content.slice(end);
			commitEditorContent(next, start + snippet.length);
			toast(
				"图片已按文章配图规格优化并插入正文，保存文章后一起进入同步列表",
				"warn",
				4500,
			);
		} catch (error) {
			toast(error.message, "error", 5500);
		} finally {
			insertImageBtn.disabled = false;
			contentFileInput.value = "";
		}
	};
	contentFileInput.addEventListener("change", async () => {
		const file = contentFileInput.files?.[0];
		if (file) await insertUploadedImageFile(file);
	});

	const commitEditorContent = (
		nextText,
		selectionStart,
		selectionEnd = selectionStart,
	) => {
		draft.content = nextText;
		contentArea.value = nextText;
		contentArea.focus();
		contentArea.setSelectionRange(selectionStart, selectionEnd);
		refreshLivePreviewMeta();
		scheduleLivePreview(60);
	};
	const wrapInline = (before, after = before, placeholder = "") => {
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		const raw = draft.content.slice(start, end);
		const selected = raw || placeholder;
		const alreadyWrapped =
			raw.length >= before.length + after.length &&
			raw.startsWith(before) &&
			raw.endsWith(after);
		let next;
		let selStart;
		let selEnd;
		if (alreadyWrapped) {
			const inner = raw.slice(before.length, raw.length - after.length);
			next = draft.content.slice(0, start) + inner + draft.content.slice(end);
			selStart = start;
			selEnd = start + inner.length;
		} else {
			next =
				draft.content.slice(0, start) +
				before +
				selected +
				after +
				draft.content.slice(end);
			selStart = start + before.length;
			selEnd = selStart + selected.length;
		}
		commitEditorContent(next, selStart, selEnd);
	};
	const selectedLineBounds = () => {
		const text = draft.content;
		const start = contentArea.selectionStart ?? text.length;
		const end = contentArea.selectionEnd ?? start;
		const lineStart = start === 0 ? 0 : text.lastIndexOf("\n", start - 1) + 1;
		const newlineIndex = text.indexOf("\n", end);
		const lineEnd = newlineIndex === -1 ? text.length : newlineIndex;
		return {
			text,
			start,
			end,
			lineStart,
			lineEnd,
			block: text.slice(lineStart, lineEnd),
			lines: text.slice(lineStart, lineEnd).split("\n"),
			collapsed: start === end,
		};
	};
	const commitLineTransform = (transform) => {
		const bounds = selectedLineBounds();
		const newBlock = transform(bounds.lines).join("\n");
		if (newBlock === bounds.block) return;
		const next =
			bounds.text.slice(0, bounds.lineStart) +
			newBlock +
			bounds.text.slice(bounds.lineEnd);
		let selStart = bounds.lineStart;
		let selEnd = bounds.lineStart + newBlock.length;
		if (bounds.collapsed) {
			const delta = newBlock.length - bounds.block.length;
			const caret = Math.max(
				bounds.lineStart,
				Math.min(bounds.start + delta, selEnd),
			);
			selStart = caret;
			selEnd = caret;
		}
		commitEditorContent(next, selStart, selEnd);
	};
	const stripListPrefix = (line) => {
		const indent = /^\s*/.exec(line)?.[0] || "";
		const body = line.slice(indent.length);
		return indent + body.replace(/^(?:[-*+]\s+(?:\[[ xX]\]\s+)?|\d+\.\s+)/, "");
	};
	const applyHeading = (level) => {
		commitLineTransform((lines) =>
			lines.map((line) => {
				if (!line.trim()) return line;
				const indent = /^\s*/.exec(line)?.[0] || "";
				const body = line.slice(indent.length);
				const same = new RegExp(`^#{${level}}\\s+`).test(body);
				const stripped = body.replace(/^#{1,6}\s+/, "");
				return same
					? indent + stripped
					: `${indent}${"#".repeat(level)} ${stripped}`;
			}),
		);
	};
	const applyQuote = () => {
		commitLineTransform((lines) => {
			const nonEmpty = lines.filter((line) => line.trim());
			const allQuoted =
				nonEmpty.length > 0 && nonEmpty.every((line) => /^\s*>\s?/.test(line));
			return lines.map((line) => {
				if (!line.trim()) return lines.length === 1 ? "> " : line;
				const indent = /^\s*/.exec(line)?.[0] || "";
				const body = line.slice(indent.length);
				return allQuoted
					? indent + body.replace(/^>\s?/, "")
					: `${indent}> ${body}`;
			});
		});
	};
	const applyList = (type) => {
		commitLineTransform((lines) => {
			const nonEmpty = lines.filter((line) => line.trim());
			const patterns = {
				bullet: /^\s*[-*+]\s+(?!\[[ xX]\]\s+)/,
				ordered: /^\s*\d+\.\s+/,
				task: /^\s*[-*+]\s+\[[ xX]\]\s+/,
			};
			const allMatch =
				nonEmpty.length > 0 &&
				nonEmpty.every((line) => patterns[type].test(line));
			const marker = (index) => {
				if (type === "ordered") return `${index + 1}. `;
				if (type === "task") return "- [ ] ";
				return "- ";
			};
			return lines.map((line, index) => {
				const indent = /^\s*/.exec(line)?.[0] || "";
				if (!line.trim()) {
					return lines.length === 1 ? marker(index) : line;
				}
				if (allMatch) return stripListPrefix(line);
				const body = line
					.slice(indent.length)
					.replace(/^(?:[-*+]\s+(?:\[[ xX]\]\s+)?|\d+\.\s+)/, "");
				return `${indent}${marker(index)}${body}`;
			});
		});
	};
	const replaceSelectionWithBlock = (block, innerText = null) => {
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		const before = draft.content.slice(0, start);
		const after = draft.content.slice(end);
		const needBefore =
			before.length && !before.endsWith("\n\n")
				? before.endsWith("\n")
					? "\n"
					: "\n\n"
				: "";
		const needAfter = after.length && !after.startsWith("\n") ? "\n" : "";
		const next = before + needBefore + block + needAfter + after;
		let selStart = start + needBefore.length + block.length;
		let selEnd = selStart;
		if (innerText) {
			const index = block.indexOf(innerText);
			if (index !== -1) {
				selStart = start + needBefore.length + index;
				selEnd = selStart + innerText.length;
			}
		}
		commitEditorContent(next, selStart, selEnd);
	};
	const applyCodeBlock = () => {
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		const selected = draft.content.slice(start, end) || "在这里输入代码";
		replaceSelectionWithBlock(`\`\`\`\n${selected}\n\`\`\``, selected);
	};
	const applyLink = () => {
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		const selected = draft.content.slice(start, end) || "链接文字";
		const url = "https://example.com";
		const snippet = `[${selected}](${url})`;
		const next =
			draft.content.slice(0, start) + snippet + draft.content.slice(end);
		const urlStart = start + selected.length + 3;
		commitEditorContent(next, urlStart, urlStart + url.length);
	};
	const buildMarkdownToolbar = () => {
		const bar = el("div", { class: "md-toolbar" });
		const tool = (label, title, handler) => {
			const button = el("button", {
				type: "button",
				class: "md-tool-btn",
				text: label,
				title,
			});
			button.addEventListener("mousedown", (event) => event.preventDefault());
			button.addEventListener("click", () => {
				handler();
				contentArea.focus();
			});
			return button;
		};
		const separator = () => el("span", { class: "md-tool-sep" });
		bar.append(
			tool("B", "加粗 (Ctrl+B)", () => wrapInline("**", "**", "加粗文字")),
			tool("I", "斜体 (Ctrl+I)", () => wrapInline("*", "*", "斜体文字")),
			tool("S", "删除线", () => wrapInline("~~", "~~", "删除线")),
			separator(),
			tool("H1", "一级标题", () => applyHeading(1)),
			tool("H2", "二级标题", () => applyHeading(2)),
			tool("H3", "三级标题", () => applyHeading(3)),
			separator(),
			tool("引用", "引用", applyQuote),
			tool("无序", "无序列表", () => applyList("bullet")),
			tool("有序", "有序列表", () => applyList("ordered")),
			tool("任务", "任务列表", () => applyList("task")),
			tool("代码", "行内代码", () => wrapInline("`", "`", "行内代码")),
			tool("代码块", "代码块", applyCodeBlock),
			separator(),
			tool("链接", "插入链接 (Ctrl+K)", applyLink),
			insertImageBtn,
			tool("表格", "插入表格", () =>
				replaceSelectionWithBlock(
					"| 列 1 | 列 2 |\n| --- | --- |\n| 内容 | 内容 |",
					"列 1",
				),
			),
			tool("分隔线", "插入分隔线", () => replaceSelectionWithBlock("---")),
		);
		const calloutOptions = [
			["", "提示框"],
			["NOTE", "提示框 NOTE"],
			["TIP", "技巧 TIP"],
			["IMPORTANT", "重要 IMPORTANT"],
			["WARNING", "警告 WARNING"],
			["CAUTION", "注意 CAUTION"],
		];
		const calloutSelect = el(
			"select",
			{ class: "md-tool-select", title: "插入提示框" },
			calloutOptions.map(([value, label]) =>
				el("option", { value, text: label }),
			),
		);
		calloutSelect.addEventListener("change", () => {
			const type = calloutSelect.value;
			if (!type) return;
			calloutSelect.value = "";
			const start = contentArea.selectionStart ?? draft.content.length;
			const end = contentArea.selectionEnd ?? start;
			const selected =
				draft.content.slice(start, end).trim() || "在这里输入内容";
			const body = selected.replace(/\n/g, "\n> ");
			replaceSelectionWithBlock(`> [!${type}]\n> ${body}`, selected);
			contentArea.focus();
		});
		bar.append(calloutSelect, contentFileInput);
		return bar;
	};
	const markdownToolbar = buildMarkdownToolbar();

	contentArea.addEventListener("paste", (event) => {
		const item = [...(event.clipboardData?.items || [])].find((entry) =>
			entry.type.startsWith("image/"),
		);
		const file = item?.getAsFile();
		if (!file) return;
		event.preventDefault();
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		insertUploadedImageFile(file, { start, end });
	});
	contentArea.addEventListener("dragover", (event) => {
		if ([...(event.dataTransfer?.types || [])].includes("Files")) {
			event.preventDefault();
		}
	});
	contentArea.addEventListener("drop", (event) => {
		const file = [...(event.dataTransfer?.files || [])].find((item) =>
			item.type.startsWith("image/"),
		);
		if (!file) return;
		event.preventDefault();
		const start = contentArea.selectionStart ?? draft.content.length;
		const end = contentArea.selectionEnd ?? start;
		insertUploadedImageFile(file, { start, end });
	});

	const previewBtn = el("button", {
		type: "button",
		class: "btn",
		text: "预览文章",
		on: { click: () => openArticlePreview(buildPayload()) },
	});
	const saveBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: isCreate ? "创建文章" : "保存文章",
	});
	saveBtn.addEventListener("click", async () => {
		saveBtn.disabled = true;
		const payload = buildPayload();
		try {
			const result = isCreate
				? await api("/api/posts", { method: "POST", body: payload })
				: await api(
						`/api/post?path=${encodeURIComponent(state.currentPost.path)}`,
						{
							method: "PUT",
							body: payload,
						},
					);
			applySyncResult(result.sync, { silentSuccess: true });
			state.posts = (await api("/api/posts")).posts;
			updateNavCounts();
			state.postMode = null;
			state.currentPost = null;
			state.postDraft = null;
			renderContent();
			toast(
				isCreate ? "文章已创建，已加入同步列表" : "文章已更新，已加入同步列表",
				"ok",
				3200,
			);
		} catch (error) {
			toast(error.message, "error", 6000);
		} finally {
			saveBtn.disabled = false;
		}
	});

	contentArea.addEventListener("keydown", (event) => {
		const mod = event.ctrlKey || event.metaKey;
		if (mod && !event.altKey) {
			const key = event.key.toLowerCase();
			if (key === "b") {
				event.preventDefault();
				wrapInline("**", "**", "加粗文字");
				return;
			}
			if (key === "i") {
				event.preventDefault();
				wrapInline("*", "*", "斜体文字");
				return;
			}
			if (key === "k") {
				event.preventDefault();
				applyLink();
				return;
			}
			if (key === "s") {
				event.preventDefault();
				saveBtn.click();
				return;
			}
		}
		if (
			event.key === "Tab" &&
			!event.ctrlKey &&
			!event.metaKey &&
			!event.altKey
		) {
			event.preventDefault();
			const start = contentArea.selectionStart ?? draft.content.length;
			const end = contentArea.selectionEnd ?? start;
			if (start === end && !event.shiftKey) {
				const next = `${draft.content.slice(0, start)}  ${draft.content.slice(end)}`;
				commitEditorContent(next, start + 2);
				return;
			}
			const bounds = selectedLineBounds();
			const newBlock = bounds.lines
				.map((line) =>
					event.shiftKey ? line.replace(/^( {1,2}|\t)/, "") : `  ${line}`,
				)
				.join("\n");
			if (newBlock === bounds.block) return;
			const next =
				bounds.text.slice(0, bounds.lineStart) +
				newBlock +
				bounds.text.slice(bounds.lineEnd);
			commitEditorContent(
				next,
				bounds.lineStart,
				bounds.lineStart + newBlock.length,
			);
			return;
		}
		if (
			event.key === "Enter" &&
			!event.shiftKey &&
			!event.ctrlKey &&
			!event.metaKey &&
			!event.altKey
		) {
			const start = contentArea.selectionStart ?? draft.content.length;
			const end = contentArea.selectionEnd ?? start;
			if (start !== end) return;
			const text = draft.content;
			const lineStart = start === 0 ? 0 : text.lastIndexOf("\n", start - 1) + 1;
			const line = text.slice(lineStart, start);
			const task = /^(\s*)[-*+]\s+\[[ xX]\]\s+(.*)$/.exec(line);
			const bullet = /^(\s*)([-*+])\s+(.*)$/.exec(line);
			const ordered = /^(\s*)(\d+)\.\s+(.*)$/.exec(line);
			const quote = /^(\s*)>\s?(.*)$/.exec(line);
			const exitList = (indent) => {
				event.preventDefault();
				const next = text.slice(0, lineStart) + indent + text.slice(start);
				commitEditorContent(next, lineStart + indent.length);
			};
			if (task) {
				if (!task[2].trim()) {
					exitList(task[1]);
					return;
				}
				event.preventDefault();
				const insert = `\n${task[1]}- [ ] `;
				const next = text.slice(0, start) + insert + text.slice(end);
				commitEditorContent(next, start + insert.length);
				return;
			}
			if (bullet) {
				if (!bullet[3].trim()) {
					exitList(bullet[1]);
					return;
				}
				event.preventDefault();
				const insert = `\n${bullet[1]}${bullet[2]} `;
				const next = text.slice(0, start) + insert + text.slice(end);
				commitEditorContent(next, start + insert.length);
				return;
			}
			if (ordered) {
				if (!ordered[3].trim()) {
					exitList(ordered[1]);
					return;
				}
				event.preventDefault();
				const insert = `\n${ordered[1]}${Number(ordered[2]) + 1}. `;
				const next = text.slice(0, start) + insert + text.slice(end);
				commitEditorContent(next, start + insert.length);
				return;
			}
			if (quote) {
				if (!quote[2].trim()) {
					exitList(quote[1]);
					return;
				}
				event.preventDefault();
				const insert = `\n${quote[1]}> `;
				const next = text.slice(0, start) + insert + text.slice(end);
				commitEditorContent(next, start + insert.length);
			}
		}
	});

	const cancelBtn = el("button", {
		type: "button",
		class: "btn",
		text: "取消",
		on: {
			click: () => {
				state.postMode = null;
				state.currentPost = null;
				state.postDraft = null;
				renderContent();
			},
		},
	});
	const actions = [cancelBtn, previewBtn, saveBtn];
	if (!isCreate && state.currentPost) {
		actions.unshift(
			el("button", {
				type: "button",
				class: "btn danger",
				text: "删除文章",
				on: {
					click: () =>
						deletePost(state.currentPost.path, state.currentPost.title),
				},
			}),
		);
	}

	const pathBox = el(
		"fieldset",
		{ class: "field-group post-path-box" },
		el("legend", {}, el("span", { text: "文章路径" })),
		el(
			"div",
			{ class: "post-path-grid" },
			el(
				"div",
				{ class: "path-field" },
				el(
					"div",
					{ class: "field-label" },
					el("span", { text: "文件路径" }),
					el("code", { class: "key", text: "path" }),
				),
				pathInput,
				el("div", {
					class: "hint",
					text: isCreate
						? "相对于 src/content/posts/，不写扩展名会自动补 .md"
						: "文件路径不可修改",
				}),
			),
			el(
				"div",
				{ class: "path-field" },
				el(
					"div",
					{ class: "field-label" },
					el("span", { text: "链接 slug" }),
					el("code", { class: "key", text: "slug" }),
				),
				slugInput,
				el("div", { class: "hint", text: "留空则按文件路径生成" }),
			),
			el(
				"div",
				{ class: "path-url-row" },
				el("span", { class: "muted small", text: "文章 URL" }),
				articleUrlPreview,
				copyUrlBtn,
			),
		),
	);
	const metaColumn = el(
		"aside",
		{ class: "post-editor-meta" },
		postField("标题", "title", titleInput),
		pathBox,
		el(
			"div",
			{ class: "field check post-status-field" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "文章状态" }),
				el("code", { class: "key", text: "flags" }),
			),
			el(
				"div",
				{ class: "check-col" },
				el("label", {}, pinnedCheck, " 置顶"),
				el("label", {}, draftCheck, " 草稿（不发布）"),
				el(
					"label",
					{
						title:
							"不出现在首页、归档、分类、标签、搜索和 RSS 中，仍可通过文章链接直接访问",
					},
					hiddenCheck,
					" 隐藏文章（不在列表显示）",
				),
			),
		),
		postField("发布日期", "published", publishedInput),
		postField("语言", "lang", langInput),
		el(
			"div",
			{ class: "field" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "分类" }),
				el("code", { class: "key", text: "category" }),
			),
			categoryEditor,
		),
		el(
			"div",
			{ class: "field" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "标签" }),
				el("code", { class: "key", text: "tags" }),
			),
			tagEditor,
		),
		el(
			"div",
			{ class: "field" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "描述 / 摘要" }),
				el("code", { class: "key", text: "description" }),
			),
			descriptionInput,
		),
		el(
			"div",
			{ class: "field" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "封面图" }),
				el("code", { class: "key", text: "image" }),
			),
			imageControl,
		),
	);
	const mainColumn = el(
		"div",
		{ class: "post-editor-main" },
		el(
			"div",
			{ class: "field post-editor-content" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "正文 Markdown" }),
				el("code", { class: "key", text: "content" }),
			),
			markdownToolbar,
			contentArea,
			el("div", {
				class: "hint md-editor-foot",
				text: "支持工具栏、Ctrl+B 加粗、Ctrl+I 斜体、Ctrl+K 链接、Ctrl+S 保存、Tab 缩进、Enter 续写列表；可粘贴或拖拽图片上传",
			}),
		),
		el("div", { class: "form-actions" }, ...actions),
	);
	const form = el(
		"div",
		{ class: "post-editor-layout" },
		metaColumn,
		mainColumn,
		livePreviewPanel,
	);
	form.addEventListener("input", (event) => {
		refreshLivePreviewMeta();
		if (event.target === contentArea) scheduleLivePreview();
	});
	form.addEventListener("change", () => {
		refreshLivePreviewMeta();
	});
	requestLivePreview();
	return el(
		"div",
		{ class: "panel post-editor-panel" },
		el(
			"div",
			{ class: "panel-header" },
			el(
				"div",
				{},
				el("h2", {
					text: isCreate
						? "新建文章"
						: `编辑文章：${draft.title || draft.path}`,
				}),
				el("p", {
					class: "muted",
					text: "左侧编辑 Markdown，右侧实时预览；文章路径统一管理，分类与标签可选择已有项或新建，隐藏文章不会出现在列表但可通过链接访问。点击「预览文章」可放大查看，保存后加入同步列表并手动同步部署。",
				}),
			),
		),
		form,
	);
}

// ── Media library ─────────────────────────────────────

function formatBytes(size) {
	if (!Number.isFinite(size)) return "";
	if (size < 1024) return `${size} B`;
	if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
	return `${(size / 1024 / 1024).toFixed(2)} MB`;
}

async function copyText(text) {
	try {
		await navigator.clipboard.writeText(text);
		toast(`已复制：${text}`, "ok", 2200);
	} catch {
		toast(`请手动复制：${text}`, "ok", 5000);
	}
}

function assetCategoryLabel(category) {
	return (
		{
			"src/assets": "主题资源 src/assets",
			public: "公共资源 public",
			"src/content": "内容资源 src/content",
		}[category] || category
	);
}

const ASSET_GROUP_LABELS = {
	all: "全部",
	wallpaper: "壁纸",
	branding: "头像与 Logo",
	article: "文章与项目图片",
	favicon: "站点图标",
	gallery: "图库",
	music: "音乐与封面",
	sponsor: "赞助码",
	effects: "特效",
	other: "其他",
};

const ASSET_GROUP_ORDER = [
	"wallpaper",
	"branding",
	"article",
	"favicon",
	"gallery",
	"music",
	"sponsor",
	"effects",
	"other",
];

const UPLOAD_KIND_LABELS = {
	all: "全部",
	image: "图片",
	audio: "音频",
	video: "视频",
};

const UPLOAD_KIND_ORDER = ["image", "audio", "video"];

const ASSET_THEME_LABELS = {
	all: "全部模式",
	light: "亮色模式",
	dark: "深色模式",
	general: "通用",
};

const ASSET_THEME_ORDER = ["light", "dark", "general"];

function mediaKind(mime) {
	if (String(mime).startsWith("image/")) return "image";
	if (String(mime).startsWith("audio/")) return "audio";
	if (String(mime).startsWith("video/")) return "video";
	return "other";
}

function renderFilterChips(keys, labels, current, counts, onSelect) {
	const bar = el("div", { class: "filter-bar" });
	for (const key of keys) {
		const button = el(
			"button",
			{
				type: "button",
				class: `filter-chip ${current === key ? "active" : ""}`,
				on: { click: () => onSelect(key) },
			},
			el("span", { text: labels[key] || key }),
			el("span", { class: "chip-count", text: String(counts[key] || 0) }),
		);
		bar.append(button);
	}
	return bar;
}

function buildAssetFilterBar(assets) {
	const counts = { all: assets.length };
	const themeCounts = { all: assets.length };
	for (const asset of assets) {
		const group = asset.group || "other";
		counts[group] = (counts[group] || 0) + 1;
		const theme = asset.theme || "general";
		themeCounts[theme] = (themeCounts[theme] || 0) + 1;
	}
	if (state.assetGroup !== "all" && !counts[state.assetGroup]) {
		state.assetGroup = "all";
	}
	if (state.assetTheme !== "all" && !themeCounts[state.assetTheme]) {
		state.assetTheme = "all";
	}
	const keys = [
		"all",
		...ASSET_GROUP_ORDER.filter((group) => counts[group] > 0),
	];
	const groupBar = renderFilterChips(
		keys,
		ASSET_GROUP_LABELS,
		state.assetGroup,
		counts,
		(group) => {
			state.assetGroup = group;
			renderContent();
		},
	);
	const themeKeys = [
		"all",
		...ASSET_THEME_ORDER.filter((theme) => themeCounts[theme] > 0),
	];
	const themeBar = renderFilterChips(
		themeKeys,
		ASSET_THEME_LABELS,
		state.assetTheme,
		themeCounts,
		(theme) => {
			state.assetTheme = theme;
			renderContent();
		},
	);
	return el("div", { class: "filter-bars" }, groupBar, themeBar);
}

function buildUploadFilterBar(media) {
	const counts = { all: media.length };
	for (const item of media) {
		const kind = mediaKind(item.mime);
		counts[kind] = (counts[kind] || 0) + 1;
	}
	if (state.uploadKind !== "all" && !counts[state.uploadKind]) {
		state.uploadKind = "all";
	}
	const keys = ["all", ...UPLOAD_KIND_ORDER.filter((kind) => counts[kind] > 0)];
	return renderFilterChips(
		keys,
		UPLOAD_KIND_LABELS,
		state.uploadKind,
		counts,
		(kind) => {
			state.uploadKind = kind;
			renderContent();
		},
	);
}

async function loadAssets() {
	if (state.assetsLoading) return;
	state.assetsLoading = true;
	if (state.tab === "media" && state.mediaSubTab === "assets") renderContent();
	try {
		const result = await api("/api/assets");
		state.assets = result.assets || [];
	} catch (error) {
		state.assets = [];
		toast(`读取站点资源失败：${error.message}`, "error", 6500);
	} finally {
		state.assetsLoading = false;
		updateNavCounts();
		if (state.tab === "media" && state.mediaSubTab === "assets") {
			renderContent();
		}
	}
}

async function replaceRepoAsset(asset, file) {
	const base64 = await readFileBase64(file);
	const result = await api(
		`/api/assets/replace?path=${encodeURIComponent(asset.path)}`,
		{ method: "POST", body: { filename: file.name, data: base64 } },
	);
	applySyncResult(result.sync, { silentSuccess: true });
	state.assetEpoch = Date.now();
	if (Array.isArray(state.assets) && result.asset) {
		const index = state.assets.findIndex((item) => item.path === asset.path);
		if (index !== -1) state.assets[index] = result.asset;
	}
	toast(`已替换：${asset.path}，已加入同步列表`, "ok", 3200);
	renderContent();
}

async function deleteRepoAsset(asset) {
	const themeNote = asset.theme
		? `\n该资源属于${asset.theme === "dark" ? "深色模式" : "亮色模式"}；亮暗模式使用不同文件，本次只删除当前文件。`
		: "";
	if (
		!window.confirm(
			`确定从仓库删除 ${asset.path}？${themeNote}\n后台会检查页面配置和文章引用并阻止误删；源码中硬编码引用的资源不会被检测，请确认后再删。`,
		)
	) {
		return;
	}
	try {
		const result = await api(
			`/api/assets?path=${encodeURIComponent(asset.path)}`,
			{ method: "DELETE" },
		);
		applySyncResult(result.sync, { silentSuccess: true });
		state.assets = (state.assets || []).filter(
			(item) => item.path !== asset.path,
		);
		updateNavCounts();
		renderContent();
		toast(
			`已删除：${asset.path}，已加入同步列表`,
			"warn",
			10000,
			result.undoToken
				? {
						label: "撤回",
						onClick: () => performUndo(result.undoToken),
					}
				: null,
		);
	} catch (error) {
		toast(error.message, "error", 6500);
	}
}

function renderUploadsGrid() {
	if (!state.media.length) {
		return el("div", {
			class: "empty-state",
			text: "还没有上传过文件。上传图片、音频或视频后会生成 /uploads/... 路径。",
		});
	}
	const visible = state.media.filter(
		(item) =>
			state.uploadKind === "all" || mediaKind(item.mime) === state.uploadKind,
	);
	if (!visible.length) {
		return el("div", {
			class: "empty-state",
			text: "该分类下暂无已上传文件。",
		});
	}
	const grid = el("div", { class: "media-grid" });
	for (const item of visible) {
		const thumb = el("div", { class: "media-thumb" });
		if (item.mime.startsWith("image/")) {
			thumb.append(
				el("img", { src: item.url, alt: item.filename, loading: "lazy" }),
			);
		} else if (item.mime.startsWith("video/")) {
			thumb.append(
				el("video", {
					src: item.url,
					muted: true,
					preload: "metadata",
				}),
			);
		} else if (item.mime.startsWith("audio/")) {
			thumb.append(el("span", { text: "音频文件" }));
		} else {
			thumb.append(el("span", { text: item.mime }));
		}
		grid.append(
			el(
				"div",
				{ class: "media-card" },
				thumb,
				el(
					"div",
					{ class: "media-body" },
					el("div", { class: "media-name", text: item.filename }),
					el("div", { class: "media-path", text: item.publicUrl }),
					el(
						"div",
						{ class: "post-meta" },
						el("span", { text: formatBytes(item.size) }),
						el(
							"span",
							{ class: `badge ${item.synced ? "green" : "warn"}` },
							item.synced ? "已同步" : "待同步",
						),
					),
					el(
						"div",
						{ class: "media-actions" },
						el("button", {
							type: "button",
							class: "btn small",
							text: "复制路径",
							on: { click: () => copyText(item.publicUrl) },
						}),
						el("button", {
							type: "button",
							class: "btn small danger",
							text: "删除",
							on: {
								click: async () => {
									if (!window.confirm(`确定删除 ${item.filename}？`)) return;
									try {
										const result = await api(
											`/api/media?filename=${encodeURIComponent(item.filename)}`,
											{ method: "DELETE" },
										);
										applySyncResult(result.sync, { silentSuccess: true });
										state.media = state.media.filter(
											(mediaItem) => mediaItem.filename !== item.filename,
										);
										updateNavCounts();
										renderContent();
										toast(
											"文件已删除，已加入同步列表",
											"warn",
											10000,
											result.undoToken
												? {
														label: "撤回",
														onClick: () => performUndo(result.undoToken),
													}
												: null,
										);
									} catch (error) {
										toast(error.message, "error", 5500);
									}
								},
							},
						}),
					),
				),
			),
		);
	}
	return grid;
}

function renderAssetsGrid() {
	if (state.assets === null) {
		return el("div", { class: "loading-inline", text: "正在读取仓库资源…" });
	}
	if (!state.assets.length) {
		return el("div", {
			class: "empty-state",
			text: "仓库里没有可管理的图片、音频或视频资源。",
		});
	}
	const visible = state.assets.filter((asset) => {
		const groupMatch =
			state.assetGroup === "all" ||
			(asset.group || "other") === state.assetGroup;
		const themeMatch =
			state.assetTheme === "all" ||
			(asset.theme || "general") === state.assetTheme;
		return groupMatch && themeMatch;
	});
	if (!visible.length) {
		return el("div", {
			class: "empty-state",
			text: "该分类或模式下暂无站点资源。",
		});
	}
	const grid = el("div", { class: "media-grid" });
	for (const asset of visible) {
		const thumb = el("div", { class: "media-thumb" });
		if (asset.kind === "image") {
			const img = el("img", {
				src: asset.previewUrl,
				alt: asset.name,
				loading: "lazy",
			});
			img.addEventListener("error", () => {
				img.remove();
				thumb.append(el("span", { text: "预览不可用" }));
			});
			thumb.append(img);
		} else if (asset.kind === "video") {
			thumb.append(
				el("video", {
					src: asset.previewUrl,
					muted: true,
					preload: "metadata",
				}),
			);
		} else if (asset.kind === "audio") {
			thumb.append(el("span", { text: "音频文件" }));
		} else {
			thumb.append(el("span", { text: asset.mime }));
		}
		const replaceInput = el("input", {
			type: "file",
			accept: "image/*,audio/*,video/*",
			hidden: true,
		});
		replaceInput.addEventListener("change", async () => {
			const file = replaceInput.files?.[0];
			if (!file) return;
			replaceInput.disabled = true;
			try {
				const targetExt = fileExtensionOf(asset.path);
				const candidateExt = fileExtensionOf(file.name);
				if (candidateExt !== targetExt) {
					throw new Error(
						`替换文件扩展名必须保持为 ${targetExt}，当前文件为 ${candidateExt || "无扩展名"}`,
					);
				}
				const prepared = await prepareUploadFile(file, {
					fixedExtension: targetExt,
					profile: resolveAssetOptimizationProfile(asset.path, file.name),
					title: `替换 ${asset.name}`,
				});
				if (!prepared) return;
				await replaceRepoAsset(asset, prepared);
			} catch (error) {
				toast(error.message, "error", 6500);
			} finally {
				replaceInput.disabled = false;
				replaceInput.value = "";
			}
		});
		const metaParts = [
			ASSET_GROUP_LABELS[asset.group] || assetCategoryLabel(asset.category),
		];
		if (asset.size !== null && asset.size !== undefined) {
			metaParts.push(formatBytes(asset.size));
		}
		const badges = [];
		if (asset.pending)
			badges.push(el("span", { class: "badge warn", text: "待同步" }));
		if (asset.theme) {
			badges.push(
				el("span", {
					class: "badge",
					text: asset.theme === "dark" ? "深色模式" : "亮色模式",
				}),
			);
		}
		badges.push(el("span", { class: "badge", text: asset.mime }));
		grid.append(
			el(
				"div",
				{ class: "media-card" },
				thumb,
				el(
					"div",
					{ class: "media-body" },
					el("div", { class: "media-name", text: asset.name }),
					el("div", { class: "media-path", text: asset.path }),
					el("div", { class: "media-path", text: `引用：${asset.ref}` }),
					el(
						"div",
						{ class: "post-meta" },
						el("span", { text: metaParts.join(" · ") }),
						...badges,
					),
					el(
						"div",
						{ class: "media-actions" },
						el("button", {
							type: "button",
							class: "btn small",
							text: "复制引用",
							on: { click: () => copyText(asset.ref) },
						}),
						el("button", {
							type: "button",
							class: "btn small",
							text: "替换",
							title: asset.theme
								? `替换${asset.theme === "dark" ? "深色模式" : "亮色模式"}资源（仅修改此文件；另一模式使用不同文件，不会同步替换），扩展名保持不变`
								: "替换文件需保持原扩展名不变，可先手动裁剪",
							on: { click: () => replaceInput.click() },
						}),
						replaceInput,
						el("button", {
							type: "button",
							class: "btn small danger",
							text: "删除",
							on: { click: () => deleteRepoAsset(asset) },
						}),
					),
				),
			),
		);
	}
	return grid;
}

function renderMedia() {
	const uploadInput = el("input", {
		type: "file",
		accept: "image/*,audio/*,video/*",
		hidden: true,
		multiple: true,
	});
	const presetSelect = el(
		"select",
		{
			class: "upload-preset",
			title: "上传图片自动优化预设",
			on: {
				change: (event) => {
					state.uploadPreset = event.target.value || "auto";
				},
			},
		},
		UPLOAD_PRESET_OPTIONS.map(([value, label]) =>
			el("option", {
				value,
				selected: value === state.uploadPreset,
				text: label,
			}),
		),
	);
	const uploadBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "上传 / 裁剪",
		on: { click: () => uploadInput.click() },
	});
	uploadInput.addEventListener("change", async () => {
		const files = [...(uploadInput.files || [])];
		if (!files.length) return;
		uploadBtn.disabled = true;
		let succeeded = 0;
		try {
			for (const file of files) {
				try {
					const profile =
						state.uploadPreset === "auto"
							? resolveOptimizationProfile({ filename: file.name })
							: IMAGE_OPTIMIZATION_PROFILES[state.uploadPreset] ||
								IMAGE_OPTIMIZATION_PROFILES.generic;
					const prepared = await prepareUploadFile(file, {
						profile,
						title: `上传 ${file.name}`,
					});
					if (!prepared) continue;
					await uploadLocalFile(prepared, { silentSuccess: true });
					succeeded += 1;
				} catch (error) {
					toast(`${file.name}: ${error.message}`, "error", 6500);
				}
			}
		} finally {
			uploadBtn.disabled = false;
			uploadInput.value = "";
			if (succeeded) {
				state.mediaSubTab = "uploads";
				state.uploadKind = "all";
				toast(
					`已按优化预设上传 ${succeeded} 个文件，已加入同步列表`,
					"ok",
					3200,
				);
				renderContent();
			}
		}
	});
	if (
		state.mediaSubTab === "assets" &&
		state.assets === null &&
		!state.assetsLoading
	) {
		queueMicrotask(() => loadAssets());
	}
	const assetCount =
		state.assets !== null
			? ` (${state.assets.length})`
			: state.assetsLoading
				? " (读取中)"
				: "";
	const subTabs = el(
		"div",
		{ class: "subtabs" },
		el("button", {
			type: "button",
			class: `subtab ${state.mediaSubTab === "assets" ? "active" : ""}`,
			text: `站点资源${assetCount}`,
			on: {
				click: () => {
					state.mediaSubTab = "assets";
					renderContent();
				},
			},
		}),
		el("button", {
			type: "button",
			class: `subtab ${state.mediaSubTab === "uploads" ? "active" : ""}`,
			text: `已上传 (${state.media.length})`,
			on: {
				click: () => {
					state.mediaSubTab = "uploads";
					renderContent();
				},
			},
		}),
	);
	let body;
	if (state.mediaSubTab === "uploads") {
		body = el(
			"div",
			{ class: "media-view" },
			state.media.length ? buildUploadFilterBar(state.media) : null,
			renderUploadsGrid(),
		);
	} else if (state.assets === null) {
		body = el("div", {
			class: "loading-inline",
			text: state.assetsLoading ? "正在读取仓库资源…" : "准备读取仓库资源…",
		});
	} else {
		body = el(
			"div",
			{ class: "media-view" },
			state.assets.length ? buildAssetFilterBar(state.assets) : null,
			renderAssetsGrid(),
		);
	}
	return el(
		"div",
		{ class: "panel" },
		el(
			"div",
			{ class: "panel-header" },
			el(
				"div",
				{},
				el("h2", { text: "媒体库" }),
				el("p", {
					class: "muted",
					text: "按资源类型与亮色/深色模式分类筛选、预览、替换和删除站点资源；上传图片会自动按用途优化（头像方形 512、Logo 1024×512、桌面壁纸 2560×1600、移动壁纸 1280×1920、文章配图 1600、收款码 PNG 等），可在上传按钮左侧选择预设或自动识别；GIF/SVG/ICO 保留原图。新文件保存在 public/uploads/，保存后加入同步列表。",
				}),
			),
			el("div", { class: "actions" }, presetSelect, uploadInput, uploadBtn),
		),
		subTabs,
		body,
	);
}

if (typeof window.matchMedia === "function") {
	window
		.matchMedia("(prefers-color-scheme: dark)")
		.addEventListener?.("change", () => {
			const mode = state.settings?.site?.themeColor?.defaultMode ?? "system";
			if (mode === "system") applyAdminTheme();
		});
}
applyAdminTheme();
init();
