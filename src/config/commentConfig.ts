// 由后台「评论」管理，源数据在 ./generated/comment.json。
import type { CommentConfig } from "../types/commentConfig";
import generatedConfig from "./generated/comment.json";

export const commentConfig: CommentConfig =
	generatedConfig as unknown as CommentConfig;
