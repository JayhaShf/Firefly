// 由后台「音乐」管理，源数据在 ./generated/music.json。
import type { MusicPlayerConfig } from "../types/musicConfig";
import generatedConfig from "./generated/music.json";

export const musicPlayerConfig: MusicPlayerConfig =
	generatedConfig as unknown as MusicPlayerConfig;
