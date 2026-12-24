import fs from "node:fs";
import path from "node:path";
import process from "node:process";

// 与 node:24-alpine 内置 node 用户一致；容器以 root 启动仅用于修正 bind mount 权限，
// 随后立刻降权到非 root 用户运行应用。
const APP_UID = 1000;
const APP_GID = 1000;

function chownTree(target) {
	let stat;
	try {
		stat = fs.lstatSync(target);
	} catch (error) {
		if (error.code === "ENOENT") return;
		throw error;
	}
	fs.chownSync(target, APP_UID, APP_GID);
	if (stat.isDirectory()) {
		for (const entry of fs.readdirSync(target)) {
			chownTree(path.join(target, entry));
		}
	}
}

const dataDir = path.resolve(process.env.DATA_DIR || "/data");

if (typeof process.getuid === "function" && process.getuid() === 0) {
	try {
		fs.mkdirSync(dataDir, { recursive: true });
		chownTree(dataDir);
	} catch (error) {
		console.error(
			`[firefly-admin] 无法准备数据目录 ${dataDir}: ${error.message}`,
		);
		process.exit(1);
	}
	process.setgid(APP_GID);
	process.setuid(APP_UID);
}

try {
	await import("./src/server.js");
} catch (error) {
	console.error("[firefly-admin] 启动失败:", error);
	process.exit(1);
}
