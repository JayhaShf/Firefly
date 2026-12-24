// 由后台「打赏」管理，源数据在 ./generated/sponsor.json。
import type { SponsorConfig } from "../types/sponsorConfig";
import generatedConfig from "./generated/sponsor.json";

export const sponsorConfig: SponsorConfig =
	generatedConfig as unknown as SponsorConfig;
