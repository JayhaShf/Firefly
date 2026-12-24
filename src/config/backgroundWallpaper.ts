// 由后台「壁纸与横幅」管理，源数据在 ./generated/wallpaper.json。
import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";
import generatedConfig from "./generated/wallpaper.json";

export const backgroundWallpaper: BackgroundWallpaperConfig =
	generatedConfig as unknown as BackgroundWallpaperConfig;
