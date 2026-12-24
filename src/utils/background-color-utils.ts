import { backgroundWallpaper, siteConfig } from "@/config";
import type { ThemeRgb } from "@/types/siteConfig";

const SAMPLE_SIZE = 48;
const COLOR_CACHE = new Map<string, ThemeRgb | null>();

let initialized = false;
let requestId = 0;
let scheduled = false;
let appliedSrc = "";
let retryCount = 0;

function clampChannel(value: number): number {
	return Math.max(0, Math.min(255, Math.round(value)));
}

export function formatThemeRgb(rgb: ThemeRgb): string {
	return `${clampChannel(rgb.r)}, ${clampChannel(rgb.g)}, ${clampChannel(rgb.b)}`;
}

function normalizeAccentRgb(
	red: number,
	green: number,
	blue: number,
): ThemeRgb | null {
	const max = Math.max(red, green, blue);
	if (max < 8) return null;
	const scale = 224 / max;
	return {
		r: clampChannel(red * scale),
		g: clampChannel(green * scale),
		b: clampChannel(blue * scale),
	};
}

function dominantRgbFromPixels(data: Uint8ClampedArray): ThemeRgb | null {
	const bins = new Map<
		number,
		{ weight: number; r: number; g: number; b: number }
	>();
	let totalWeight = 0;

	for (let i = 0; i < data.length; i += 4) {
		const alpha = data[i + 3] / 255;
		if (alpha < 0.5) continue;

		const r = data[i];
		const g = data[i + 1];
		const b = data[i + 2];
		const max = Math.max(r, g, b);
		const min = Math.min(r, g, b);
		const delta = max - min;
		if (delta < 18) continue;

		const lightness = (max + min) / 510;
		if (lightness < 0.06 || lightness > 0.94) continue;
		const saturation = delta / max;
		if (saturation < 0.12) continue;

		const weight =
			saturation *
			(0.35 + saturation) *
			(1 - Math.min(0.75, Math.abs(lightness - 0.55)));
		const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
		const bucket = bins.get(key) || { weight: 0, r: 0, g: 0, b: 0 };
		bucket.weight += weight;
		bucket.r += r * weight;
		bucket.g += g * weight;
		bucket.b += b * weight;
		bins.set(key, bucket);
		totalWeight += weight;
	}

	if (totalWeight <= 0.05) return null;

	let best: { weight: number; r: number; g: number; b: number } | null = null;
	for (const bucket of bins.values()) {
		if (!best || bucket.weight > best.weight) best = bucket;
	}
	if (!best || best.weight <= 0) return null;

	return normalizeAccentRgb(
		best.r / best.weight,
		best.g / best.weight,
		best.b / best.weight,
	);
}

function extractRgbFromImage(image: HTMLImageElement): ThemeRgb | null {
	if (!image.naturalWidth || !image.naturalHeight) return null;
	const canvas = document.createElement("canvas");
	canvas.width = SAMPLE_SIZE;
	canvas.height = SAMPLE_SIZE;
	const context = canvas.getContext("2d", { willReadFrequently: true });
	if (!context) return null;
	context.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	const pixels = context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	return dominantRgbFromPixels(pixels.data);
}

function waitForImageReady(image: HTMLImageElement): Promise<boolean> {
	if (image.complete) {
		return Promise.resolve(image.naturalWidth > 0);
	}
	const { promise, resolve } = Promise.withResolvers<boolean>();
	let settled = false;
	let timer = 0;
	const finish = (ready: boolean): void => {
		if (settled) return;
		settled = true;
		window.clearTimeout(timer);
		image.removeEventListener("load", onLoad);
		image.removeEventListener("error", onError);
		resolve(ready);
	};
	const onLoad = (): void => finish(true);
	const onError = (): void => finish(false);
	image.addEventListener("load", onLoad, { once: true });
	image.addEventListener("error", onError, { once: true });
	timer = window.setTimeout(
		() => finish(image.complete && image.naturalWidth > 0),
		4000,
	);
	return promise;
}

function pickVisibleWallpaperImage(): HTMLImageElement | null {
	const active = document.querySelector<HTMLImageElement>(
		"#banner-images-container .slide-item.active img",
	);
	if (active && active.getClientRects().length > 0) return active;

	const images = Array.from(
		document.querySelectorAll<HTMLImageElement>("#wallpaper-wrapper img"),
	);
	return (
		images.find(
			(image) =>
				image.offsetParent !== null && image.getClientRects().length > 0,
		) ??
		images[0] ??
		null
	);
}

function applyRgbToDocument(rgb: ThemeRgb): void {
	const cssRgb = formatThemeRgb(rgb);
	document.documentElement.style.setProperty("--primary-rgb", cssRgb);
	const browserThemeMeta = document.querySelector('meta[name="theme-color"]');
	if (browserThemeMeta) {
		const isDark = document.documentElement.classList.contains("dark");
		browserThemeMeta.setAttribute(
			"content",
			isDark ? "rgb(22, 23, 25)" : "rgb(246, 247, 248)",
		);
	}
	const carrier = document.getElementById("config-carrier");
	if (carrier) carrier.dataset.themeRgb = cssRgb;
	window.dispatchEvent(
		new CustomEvent("backgroundColorChange", { detail: { rgb } }),
	);
}

function hasManualColorOverride(): boolean {
	try {
		return window.localStorage.getItem("themeRgbManual") === "1";
	} catch {
		return false;
	}
}

export async function applyBackgroundColor(options?: {
	force?: boolean;
}): Promise<void> {
	if (typeof window === "undefined" || typeof document === "undefined") {
		return;
	}
	if (siteConfig.themeColor.autoColor === false) return;
	if (backgroundWallpaper.mode === "none") return;
	if (!options?.force && hasManualColorOverride()) return;

	const image = pickVisibleWallpaperImage();
	if (!image) {
		if (retryCount < 4) {
			retryCount += 1;
			window.setTimeout(() => {
				void applyBackgroundColor(options);
			}, 250 * retryCount);
		}
		return;
	}
	retryCount = 0;

	const src = image.currentSrc || image.src;
	if (!src) return;
	if (!options?.force && src === appliedSrc) {
		const cached = COLOR_CACHE.get(src);
		if (cached === undefined || cached === null) return;
		const current = document.documentElement.style
			.getPropertyValue("--primary-rgb")
			.trim();
		if (current !== formatThemeRgb(cached)) {
			applyRgbToDocument(cached);
		}
		return;
	}

	const currentRequest = ++requestId;
	const ready = await waitForImageReady(image);
	if (currentRequest !== requestId) return;
	if (!ready) return;
	if (!options?.force && hasManualColorOverride()) return;

	let rgb = COLOR_CACHE.get(src);
	if (rgb === undefined) {
		try {
			rgb = extractRgbFromImage(image);
		} catch {
			// 跨域图片可能污染画布，保留配置中的手动 RGB
			rgb = null;
		}
		COLOR_CACHE.set(src, rgb);
	}
	if (rgb === null) return;
	appliedSrc = src;
	applyRgbToDocument(rgb);
}

export function scheduleBackgroundColor(): void {
	if (scheduled || typeof window === "undefined") return;
	scheduled = true;
	window.requestAnimationFrame(() => {
		scheduled = false;
		void applyBackgroundColor();
	});
}

export function initBackgroundColor(): void {
	if (initialized || typeof window === "undefined") return;
	initialized = true;
	scheduleBackgroundColor();
	const bindSwupPageView = (): void => {
		window.swup?.hooks?.on?.("page:view", scheduleBackgroundColor);
	};
	if (window.swup?.hooks) {
		bindSwupPageView();
	} else {
		document.addEventListener("swup:enable", bindSwupPageView, { once: true });
	}
	window.setTimeout(scheduleBackgroundColor, 350);
	window.setTimeout(scheduleBackgroundColor, 1200);
	document.addEventListener("astro:page-load", scheduleBackgroundColor);
	document.addEventListener("swup:contentReplaced", scheduleBackgroundColor);
	document.addEventListener(
		"load",
		(event) => {
			if (
				event.target instanceof HTMLImageElement &&
				event.target.closest("#wallpaper-wrapper")
			) {
				scheduleBackgroundColor();
			}
		},
		true,
	);
}
