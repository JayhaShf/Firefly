const appEl = document.getElementById("app");

const TABS = [
	{ id: "posts", label: "文章" },
	{ id: "site", label: "站点设置" },
	{ id: "profile", label: "个人资料" },
	{ id: "wallpaper", label: "壁纸与横幅" },
	{ id: "announcement", label: "公告" },
	{ id: "friends", label: "友链" },
	{ id: "sponsor", label: "打赏" },
	{ id: "comment", label: "评论" },
	{ id: "music", label: "音乐" },
	{ id: "license", label: "许可证" },
	{ id: "footer", label: "页脚 HTML" },
	{ id: "media", label: "媒体库" },
];

const FIELD_LABELS = {
	title: "标题",
	subtitle: "副标题",
	description: "描述",
	keywords: "关键词",
	site_url: "站点 URL",
	siteStartDate: "站点开始日期",
	themeColor: "主题色",
	hue: "色相 (0-360)",
	defaultMode: "默认模式",
	favicon: "站点图标",
	navbar: "导航栏",
	logo: "Logo",
	value: "值 / 路径",
	valueDark: "暗色模式值",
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
};

const CHOICES = {
	"site.themeColor.defaultMode": ["light", "dark", "system"],
	"site.navbar.logo.type": ["icon", "image", "url"],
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
};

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
	assets: null,
	assetsLoading: false,
	assetEpoch: Date.now(),
	sync: null,
	tab: "posts",
	dirty: false,
	settingsDraft: {},
	postMode: null,
	postLoading: false,
	currentPost: null,
	postDraft: null,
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

function toast(message, kind = "ok", duration = 4200) {
	let host = document.querySelector(".toasts");
	if (!host) {
		host = el("div", { class: "toasts" });
		document.body.append(host);
	}
	const node = el("div", { class: `toast ${kind}`, text: message });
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
		badge.title = state.sync.lastError || "点击“立即同步”重试";
	} else if (lastSync) {
		badge.classList.add("ok");
		syncText.textContent = lastSync.sha
			? `已同步 ${lastSync.sha.slice(0, 7)}`
			: "已保存（本地）";
		badge.title = lastSync.at
			? `${lastSync.message || ""} · ${new Date(lastSync.at).toLocaleString()}`
			: "";
	} else {
		syncText.textContent =
			state.sync.mode === "local" ? "本地模式" : "尚未同步";
		badge.title = "";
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
	} else if (result.synced && !options.silentSuccess) {
		if (state.sync?.mode === "local") toast("已保存并写入本地仓库", "ok", 2400);
		else toast("已提交到 GitHub，稍后自动重新部署", "ok", 3200);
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
	card.append(
		el("h1", { text: "Firefly 博客管理后台" }),
		el("p", { text: "登录后可以管理文章、壁纸、站点配置和媒体文件。" }),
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

async function loadBootstrap() {
	const data = await api("/api/bootstrap");
	state.csrf = data.csrfToken;
	state.user = data.user;
	state.settings = data.settings;
	state.posts = data.posts;
	state.media = data.media;
	state.sync = data.sync;
}

function renderAppShell() {
	const navButtons = new Map();
	const navCounts = new Map();
	const nav = el("nav", { class: "nav" });
	for (const tab of TABS) {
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
		"span",
		{ class: "sync-pill" },
		el("span", { class: "dot" }),
		el("span", { class: "sync-text", text: "加载中" }),
	);
	const syncBtn = el("button", {
		type: "button",
		class: "btn small",
		text: "立即同步",
		on: { click: syncNow },
	});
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
			el("div", { class: "brand-title", text: "Firefly 管理后台" }),
			el("div", { class: "brand-sub", text: "壁纸 · 文章 · 配置" }),
		),
		nav,
		el("div", {
			class: "sidebar-foot",
			text: "每次保存会提交到 GitHub，由部署平台自动重新构建。",
		}),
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

async function syncNow() {
	if (!state.ui) return;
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
				lastSync: data.lastSync,
			});
		} else {
			if (state.sync) {
				state.sync.pending = data.pending ?? 0;
				if (data.lastSync) state.sync.lastSync = data.lastSync;
				delete state.sync.lastError;
			}
			updateSyncUI();
			toast(data.synced ? "同步成功" : "没有待同步内容", "ok", 2400);
		}
	} catch (error) {
		toast(`同步请求失败：${error.message}`, "error", 6000);
	} finally {
		state.ui.syncBtn.disabled = false;
		updateSyncUI();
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
	content.replaceChildren();
	if (state.tab === "posts") content.append(renderPosts());
	else if (state.tab === "media") content.append(renderMedia());
	else if (state.tab === "footer") content.append(renderFooterEditor());
	else content.append(renderSettingsEditor(state.tab));
	updateNavCounts();
}

function labelFor(key) {
	return FIELD_LABELS[key] || key;
}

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
			const media = await uploadLocalFile(file, { silentSuccess: true });
			input.value = `/uploads/${media.filename}`;
			setValue(input.value);
			updatePreview(input.value);
			toast(
				options.uploadHint ||
					"图片已上传并填入路径，请点击右上角「保存并推送」后生效",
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

function renderPrimitiveControl(value, path, setValue) {
	const keyName =
		[...path].reverse().find((item) => typeof item === "string") || "";
	const pathKey = path.filter((item) => typeof item === "string").join(".");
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
		const choices = CHOICES[pathKey];
		if (choices) {
			const options = choices.includes(value) ? choices : [value, ...choices];
			const select = el(
				"select",
				{ on: { change: (event) => setValue(event.target.value) } },
				options.map((option) =>
					el(
						"option",
						{ value: option, selected: option === value },
						CHOICE_LABELS[option]
							? `${CHOICE_LABELS[option]} (${option})`
							: option,
					),
				),
			);
			return select;
		}
		if (isUploadField(keyName, path)) {
			const { container } = createImageStringControl(value, setValue);
			return container;
		}
		const multiline =
			keyName === "content" ||
			keyName === "usage" ||
			value.length > 120 ||
			value.includes("\n");
		if (multiline) {
			return el("textarea", {
				rows: keyName === "content" || keyName === "usage" ? 4 : 3,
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
	const templates = {
		links: { name: "", icon: "", url: "", showName: false },
		favicon: { src: "" },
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
			el("span", { text: labelFor(key) }),
			el("code", { class: "key", text: key }),
		),
		el("div", { class: "array-field" }, list, addBtn),
	);
	return container;
}

function renderValueField(key, value, path, setValue, notify) {
	if (Array.isArray(value)) return renderArrayField(key, value, path, notify);
	if (isPlainObject(value)) {
		const group = el(
			"fieldset",
			{ class: "field-group" },
			el(
				"legend",
				{},
				el("span", { text: labelFor(key) }),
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
					el("span", { text: labelFor(key) }),
					" ",
					el("code", { class: "key", text: key }),
				),
			),
		);
	}
	const control = renderPrimitiveControl(value, path, setValue);
	return el(
		"div",
		{ class: "field" },
		el(
			"div",
			{ class: "field-label" },
			el("span", { text: labelFor(key) }),
			el("code", { class: "key", text: key }),
		),
		control,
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

function renderSettingsEditor(key) {
	const draft = structuredClone(state.settings[key]);
	state.settingsDraft[key] = draft;
	state.dirty = false;
	const title = TABS.find((item) => item.id === key)?.label || key;
	const dirtyBadge = el("span", {
		class: "badge warn",
		text: "有未保存修改",
		hidden: true,
	});
	const notifyDirty = () => {
		markDirty();
		dirtyBadge.hidden = false;
	};
	const saveBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "保存并推送",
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
			applySyncResult(result.sync);
			toast(`${title} 已保存`, "ok", 2600);
		} catch (error) {
			toast(error.message, "error", 6000);
		} finally {
			saveBtn.disabled = false;
		}
	});
	const form = el("div", { class: "settings-form" });
	form.append(renderObject(draft, [key], notifyDirty));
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
					text: "修改后点击保存，后台会写入 src/config/generated/ 并提交到 GitHub。",
				}),
			),
			el("div", { class: "actions" }, dirtyBadge, reloadBtn, saveBtn),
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
		class: "badge warn",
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
		text: "保存并推送",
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
			applySyncResult(result.sync);
			toast("页脚 HTML 已保存", "ok", 2600);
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
					text: "写入 src/config/FooterConfig.html，可以放备案号、链接等自定义 HTML。",
				}),
			),
			el("div", { class: "actions" }, dirtyBadge, saveBtn),
		),
		el("div", { class: "field" }, textarea),
	);
}

// ── Posts ─────────────────────────────────────────────

function currentDateString() {
	const now = new Date();
	const month = String(now.getMonth() + 1).padStart(2, "0");
	const day = String(now.getDate()).padStart(2, "0");
	return `${now.getFullYear()}-${month}-${day}`;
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
		tagsText: "",
		category: "",
		pinned: false,
		draft: false,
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
			tagsText: (post.tags || []).join(", "),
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
		applySyncResult(result.sync);
		state.posts = (await api("/api/posts")).posts;
		updateNavCounts();
		state.postMode = null;
		state.currentPost = null;
		state.postDraft = null;
		renderContent();
		toast("文章已删除", "ok", 2600);
	} catch (error) {
		toast(error.message, "error", 6000);
	}
}

function postBadge(text, cls = "") {
	return el("span", { class: `badge ${cls}`.trim(), text });
}

function renderPosts() {
	if (state.postMode) return renderPostEditor();
	const list = el("div", {});
	if (!state.posts.length) {
		list.append(
			el("div", {
				class: "empty-state",
				text: "还没有文章，点击右上角新建一篇吧。",
			}),
		);
	} else {
		for (const post of state.posts) {
			const badges = [];
			if (post.draft) badges.push(postBadge("草稿", "warn"));
			if (post.pinned) badges.push(postBadge("置顶", "green"));
			if (post.category) badges.push(postBadge(post.category));
			for (const tag of (post.tags || []).slice(0, 3))
				badges.push(postBadge(`#${tag}`));
			list.append(
				el(
					"div",
					{ class: "post-item" },
					el(
						"div",
						{},
						el("div", { class: "post-title", text: post.title || "(无标题)" }),
						el(
							"div",
							{ class: "post-meta" },
							el("span", { text: post.published || "未设置日期" }),
							el("span", { text: post.path }),
							...badges,
						),
					),
					el(
						"div",
						{ class: "actions" },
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
					),
				),
			);
		}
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
				el("h2", { text: "文章" }),
				el("p", {
					class: "muted",
					text: "文章保存为 src/content/posts/ 下的 Markdown，并自动提交到 GitHub。",
				}),
			),
			el(
				"div",
				{ class: "actions" },
				el("button", {
					type: "button",
					class: "btn primary",
					text: "＋ 新建文章",
					on: { click: startCreatePost },
				}),
			),
		),
		list,
	);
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
	const pathInput = el("input", {
		type: "text",
		value: draft.path,
		readOnly: !isCreate,
		placeholder: "例如 my-new-post 或 guide/my-new-post",
		on: {
			input: (event) => {
				draft.path = event.target.value;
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
			},
		},
	});
	const publishedInput = el("input", {
		type: "date",
		value: draft.published,
		on: {
			input: (event) => {
				draft.published = event.target.value;
			},
		},
	});
	const categoryInput = el("input", {
		type: "text",
		value: draft.category,
		placeholder: "例如 技术教程",
		on: {
			input: (event) => {
				draft.category = event.target.value;
			},
		},
	});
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
	const tagsInput = el("input", {
		type: "text",
		value: draft.tagsText,
		placeholder: "用逗号分隔，例如 OpenWrt, Lede",
		on: {
			input: (event) => {
				draft.tagsText = event.target.value;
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
		},
		{ uploadHint: "封面图已上传并填入路径，请点击「保存文章」后生效" },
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
	const contentArea = el("textarea", {
		class: "code",
		rows: 20,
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
		class: "btn small",
		text: "上传并插入图片",
		on: { click: () => contentFileInput.click() },
	});
	contentFileInput.addEventListener("change", async () => {
		const file = contentFileInput.files?.[0];
		if (!file) return;
		insertImageBtn.disabled = true;
		try {
			const media = await uploadLocalFile(file, { silentSuccess: true });
			const alt = file.name.replace(/\.[^.]+$/, "");
			const snippet = `![${alt}](${media.publicUrl})`;
			const start = contentArea.selectionStart ?? draft.content.length;
			const end = contentArea.selectionEnd ?? start;
			draft.content =
				draft.content.slice(0, start) + snippet + draft.content.slice(end);
			contentArea.value = draft.content;
			contentArea.focus();
			contentArea.selectionStart = contentArea.selectionEnd =
				start + snippet.length;
			toast("图片已上传并插入正文，请保存文章后生效", "warn", 4500);
		} catch (error) {
			toast(error.message, "error", 5500);
		} finally {
			insertImageBtn.disabled = false;
			contentFileInput.value = "";
		}
	});

	const saveBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: isCreate ? "创建文章" : "保存文章",
	});
	saveBtn.addEventListener("click", async () => {
		saveBtn.disabled = true;
		const payload = {
			title: draft.title,
			slug: draft.slug,
			published: draft.published,
			description: draft.description,
			image: draft.image,
			tags: draft.tagsText
				.split(",")
				.map((item) => item.trim())
				.filter(Boolean),
			category: draft.category,
			pinned: Boolean(draft.pinned),
			draft: Boolean(draft.draft),
			lang: draft.lang,
			content: draft.content,
		};
		if (isCreate) payload.path = draft.path;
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
			applySyncResult(result.sync);
			state.posts = (await api("/api/posts")).posts;
			updateNavCounts();
			state.postMode = null;
			state.currentPost = null;
			state.postDraft = null;
			renderContent();
			toast(isCreate ? "文章已创建" : "文章已更新", "ok", 2800);
		} catch (error) {
			toast(error.message, "error", 6000);
		} finally {
			saveBtn.disabled = false;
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
	const actions = [cancelBtn, saveBtn];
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

	const form = el(
		"div",
		{ class: "post-editor-grid" },
		el("div", { class: "span-2" }, postField("标题", "title", titleInput)),
		el(
			"div",
			{ class: isCreate ? "" : "span-2" },
			postField(
				"文件路径",
				"path",
				pathInput,
				isCreate
					? "相对于 src/content/posts/，不写扩展名会自动补 .md"
					: "文件路径不可修改",
			),
		),
		postField("slug", "slug", slugInput, "文章 URL：/posts/<slug>/"),
		postField("发布日期", "published", publishedInput),
		postField("分类", "category", categoryInput),
		postField("标签", "tags", tagsInput),
		postField("语言", "lang", langInput),
		el(
			"div",
			{ class: "field span-2" },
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
			{ class: "field span-2" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "封面图" }),
				el("code", { class: "key", text: "image" }),
			),
			imageControl,
		),
		el(
			"div",
			{ class: "field span-2 check" },
			el(
				"div",
				{ class: "check-row" },
				el("label", {}, pinnedCheck, " 置顶"),
				el(
					"label",
					{ style: "margin-left:18px" },
					draftCheck,
					" 草稿（不发布）",
				),
			),
		),
		el(
			"div",
			{ class: "field span-2" },
			el(
				"div",
				{ class: "field-label" },
				el("span", { text: "正文 Markdown" }),
				el("code", { class: "key", text: "content" }),
				el(
					"span",
					{ style: "margin-left:auto" },
					insertImageBtn,
					contentFileInput,
				),
			),
			contentArea,
		),
		el(
			"div",
			{ class: "span-2" },
			el("div", { class: "form-actions" }, ...actions),
		),
	);
	return el(
		"div",
		{ class: "panel" },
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
					text: "Frontmatter 字段与 Markdown 正文一起保存，提交后自动部署。",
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
	applySyncResult(result.sync);
	state.assetEpoch = Date.now();
	if (Array.isArray(state.assets) && result.asset) {
		const index = state.assets.findIndex((item) => item.path === asset.path);
		if (index !== -1) state.assets[index] = result.asset;
	}
	toast(`已替换：${asset.path}`, "ok", 3000);
	renderContent();
}

async function deleteRepoAsset(asset) {
	if (
		!window.confirm(
			`确定从仓库删除 ${asset.path}？\n后台会检查页面配置和文章引用并阻止误删；源码中硬编码引用的资源不会被检测，请确认后再删。`,
		)
	) {
		return;
	}
	try {
		const result = await api(
			`/api/assets?path=${encodeURIComponent(asset.path)}`,
			{ method: "DELETE" },
		);
		applySyncResult(result.sync);
		state.assets = (state.assets || []).filter(
			(item) => item.path !== asset.path,
		);
		updateNavCounts();
		renderContent();
		toast(`已删除：${asset.path}`, "ok", 2800);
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
	const grid = el("div", { class: "media-grid" });
	for (const item of state.media) {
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
										applySyncResult(result.sync);
										state.media = state.media.filter(
											(mediaItem) => mediaItem.filename !== item.filename,
										);
										updateNavCounts();
										renderContent();
										toast("文件已删除", "ok", 2400);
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
	if (state.assets === null && state.assetsLoading) {
		return el("div", { class: "loading-inline", text: "正在读取仓库资源…" });
	}
	if (!state.assets?.length) {
		return el("div", {
			class: "empty-state",
			text: "仓库里没有可管理的图片、音频或视频资源。",
		});
	}
	const grid = el("div", { class: "media-grid" });
	for (const asset of state.assets) {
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
				await replaceRepoAsset(asset, file);
			} catch (error) {
				toast(error.message, "error", 6500);
			} finally {
				replaceInput.disabled = false;
				replaceInput.value = "";
			}
		});
		const metaParts = [assetCategoryLabel(asset.category)];
		if (asset.size !== null && asset.size !== undefined) {
			metaParts.push(formatBytes(asset.size));
		}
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
						el("span", { class: "badge", text: asset.mime }),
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
							title: "替换文件需保持原扩展名不变",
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
	const uploadBtn = el("button", {
		type: "button",
		class: "btn primary",
		text: "上传文件",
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
					await uploadLocalFile(file);
					succeeded += 1;
				} catch (error) {
					toast(`${file.name}: ${error.message}`, "error", 6500);
				}
			}
		} finally {
			uploadBtn.disabled = false;
			uploadInput.value = "";
			if (succeeded) {
				toast(`已上传 ${succeeded} 个文件`, "ok", 2600);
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
					text: "预览、替换、删除仓库里的图片/音频/视频；新上传文件保存在 public/uploads/ 并提交到 GitHub。",
				}),
			),
			el("div", { class: "actions" }, uploadInput, uploadBtn),
		),
		subTabs,
		state.mediaSubTab === "uploads" ? renderUploadsGrid() : renderAssetsGrid(),
	);
}

init();
