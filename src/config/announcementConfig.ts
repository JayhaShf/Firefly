// 由后台「公告」管理，源数据在 ./generated/announcement.json。
import type { AnnouncementConfig } from "../types/announcementConfig";
import generatedConfig from "./generated/announcement.json";

export const announcementConfig: AnnouncementConfig =
	generatedConfig as unknown as AnnouncementConfig;
