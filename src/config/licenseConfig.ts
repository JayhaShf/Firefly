import type { LicenseConfig } from "../types/licenseConfig";
import generatedConfig from "./generated/license.json";

export const licenseConfig: LicenseConfig =
	generatedConfig as unknown as LicenseConfig;
