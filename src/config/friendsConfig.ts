// 由后台「友链」管理，源数据在 ./generated/friends.json。
import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";
import generatedConfig from "./generated/friends.json";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig =
	generatedConfig.page as unknown as FriendsPageConfig;

// 友链配置
export const friendsConfig: FriendLink[] =
	generatedConfig.friends as unknown as FriendLink[];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
