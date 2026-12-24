import { backgroundWallpaper, siteConfig } from "@/config";

const SAMPLE_SIZE = 48;
const HUE_BIN_COUNT = 36;
const HUE_CACHE = new Map<string, number | null>();

let initialized = false;
let requestId = 0;
let scheduled = false;
let appliedSrc = "";
let retryCount = 0;

function dominantHueFromPixels(data: Uint8ClampedArray): number | null {
	const bins = new Float64Array(HUE_BIN_COUNT);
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
		const denominator = 1 - Math.abs(2 * lightness - 1);
		const saturation = delta / (denominator || 1);
		if (saturation < 0.12) continue;

		let hue: number;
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
		const bin = Math.floor(hue / 10) % HUE_BIN_COUNT;
		bins[bin] += weight;
		totalWeight += weight;
	}

	if (totalWeight <= 0.05) return null;

	let bestBin = 0;
	for (let i = 1; i < HUE_BIN_COUNT; i++) {
		if (bins[i] > bins[bestBin]) bestBin = i;
	}

	let sinSum = 0;
	let cosSum = 0;
	for (let offset = -2; offset <= 2; offset++) {
		const bin = (bestBin + offset + HUE_BIN_COUNT) % HUE_BIN_COUNT;
		const weight = bins[bin];
		if (weight <= 0) continue;
		const angle = (((bin + 0.5) * 10) / 180) * Math.PI;
		sinSum += Math.sin(angle) * weight;
		cosSum += Math.cos(angle) * weight;
	}
	if (sinSum === 0 && cosSum === 0) return null;

	const hue = ((Math.atan2(sinSum, cosSum) * 180) / Math.PI + 360) % 360;
	return Math.round(hue) % 360;
}

function extractHueFromImage(image: HTMLImageElement): number | null {
	if (!image.naturalWidth || !image.naturalHeight) return null;
	const canvas = document.createElement("canvas");
	canvas.width = SAMPLE_SIZE;
	canvas.height = SAMPLE_SIZE;
	const context = canvas.getContext("2d", { willReadFrequently: true });
	if (!context) return null;
	context.drawImage(image, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	const pixels = context.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
	return dominantHueFromPixels(pixels.data);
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

function applyHueToDocument(hue: number): void {
	document.documentElement.style.setProperty("--hue", String(hue));
	const browserThemeMeta = document.querySelector('meta[name="theme-color"]');
	if (browserThemeMeta) {
		const isDark = document.documentElement.classList.contains("dark");
		browserThemeMeta.setAttribute(
			"content",
			`hsl(${hue} 12% ${isDark ? "10%" : "96%"})`,
		);
	}
	const carrier = document.getElementById("config-carrier");
	if (carrier) carrier.dataset.hue = String(hue);
	window.dispatchEvent(
		new CustomEvent("backgroundHueChange", { detail: { hue } }),
	);
}

function hasManualHueOverride(): boolean {
	try {
		return window.localStorage.getItem("hueManual") === "1";
	} catch {
		return false;
	}
}

export async function applyBackgroundHue(options?: {
	force?: boolean;
}): Promise<void> {
	if (typeof window === "undefined" || typeof document === "undefined") {
		return;
	}
	if (siteConfig.themeColor.autoHue === false) return;
	if (backgroundWallpaper.mode === "none") return;
	if (!options?.force && hasManualHueOverride()) return;

	const image = pickVisibleWallpaperImage();
	if (!image) {
		if (retryCount < 4) {
			retryCount += 1;
			window.setTimeout(() => {
				void applyBackgroundHue(options);
			}, 250 * retryCount);
		}
		return;
	}
	retryCount = 0;

	const src = image.currentSrc || image.src;
	if (!src) return;
	if (!options?.force && src === appliedSrc) {
		const cachedHue = HUE_CACHE.get(src);
		if (cachedHue === undefined || cachedHue === null) return;
		const currentHue = document.documentElement.style
			.getPropertyValue("--hue")
			.trim();
		if (currentHue !== String(cachedHue)) {
			applyHueToDocument(cachedHue);
		}
		return;
	}

	const currentRequest = ++requestId;
	const ready = await waitForImageReady(image);
	if (currentRequest !== requestId) return;
	if (!ready) return;
	if (!options?.force && hasManualHueOverride()) return;

	let hue = HUE_CACHE.get(src);
	if (hue === undefined) {
		try {
			hue = extractHueFromImage(image);
		} catch {
			// 跨域图片可能污染画布，保留配置中的手动色相
			hue = null;
		}
		HUE_CACHE.set(src, hue);
	}
	if (hue === null) return;
	appliedSrc = src;
	applyHueToDocument(hue);
}

export function scheduleBackgroundHue(): void {
	if (scheduled || typeof window === "undefined") return;
	scheduled = true;
	window.requestAnimationFrame(() => {
		scheduled = false;
		void applyBackgroundHue();
	});
}

export function initBackgroundHue(): void {
	if (initialized || typeof window === "undefined") return;
	initialized = true;
	scheduleBackgroundHue();
	const bindSwupPageView = (): void => {
		window.swup?.hooks?.on?.("page:view", scheduleBackgroundHue);
	};
	if (window.swup?.hooks) {
		bindSwupPageView();
	} else {
		document.addEventListener("swup:enable", bindSwupPageView, { once: true });
	}
	window.setTimeout(scheduleBackgroundHue, 350);
	window.setTimeout(scheduleBackgroundHue, 1200);
	document.addEventListener("astro:page-load", scheduleBackgroundHue);
	document.addEventListener("swup:contentReplaced", scheduleBackgroundHue);
	document.addEventListener(
		"load",
		(event) => {
			if (
				event.target instanceof HTMLImageElement &&
				event.target.closest("#wallpaper-wrapper")
			) {
				scheduleBackgroundHue();
			}
		},
		true,
	);
}
