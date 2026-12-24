// 由后台「个人资料」管理，源数据在 ./generated/profile.json。
import type { ProfileConfig } from "../types/profileConfig";
import generatedConfig from "./generated/profile.json";

export const profileConfig: ProfileConfig =
	generatedConfig as unknown as ProfileConfig;
