import type { SponsorConfig } from "../types/sponsorConfig";
import generatedConfig from "./generated/sponsor.json";

export const sponsorConfig: SponsorConfig =
	generatedConfig as unknown as SponsorConfig;
