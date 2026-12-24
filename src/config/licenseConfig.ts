// 由后台「许可证」管理，源数据在 ./generated/license.json。
import type { LicenseConfig } from "../types/licenseConfig";
import generatedConfig from "./generated/license.json";

export const licenseConfig: LicenseConfig =
	generatedConfig as unknown as LicenseConfig;
