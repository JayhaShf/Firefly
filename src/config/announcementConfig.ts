import type { AnnouncementConfig } from "../types/announcementConfig";
import generatedConfig from "./generated/announcement.json";

export const announcementConfig: AnnouncementConfig =
	generatedConfig as unknown as AnnouncementConfig;
