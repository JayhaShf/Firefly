import type { ProfileConfig } from "../types/profileConfig";
import generatedConfig from "./generated/profile.json";

export const profileConfig: ProfileConfig =
	generatedConfig as unknown as ProfileConfig;
