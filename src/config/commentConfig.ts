import type { CommentConfig } from "../types/commentConfig";
import generatedConfig from "./generated/comment.json";

export const commentConfig: CommentConfig =
	generatedConfig as unknown as CommentConfig;
