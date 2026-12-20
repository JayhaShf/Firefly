import type { MusicPlayerConfig } from "../types/musicConfig";
import generatedConfig from "./generated/music.json";

export const musicPlayerConfig: MusicPlayerConfig =
	generatedConfig as unknown as MusicPlayerConfig;
