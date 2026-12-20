import type { BackgroundWallpaperConfig } from "@/types/backgroundWallpaper";
import generatedConfig from "./generated/wallpaper.json";

export const backgroundWallpaper: BackgroundWallpaperConfig =
	generatedConfig as unknown as BackgroundWallpaperConfig;
