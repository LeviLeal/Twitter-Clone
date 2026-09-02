"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "../lib/prisma";
import { TweetType, UserType } from "../lib/types";

// Get all available users for user-switching and initial setup
export async function getUsers(): Promise<UserType[]> {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        _count: {
          select: {
            followedBy: true,
            following: true,
            tweets: true,
          },
        },
      },
    });

    return users.map((u) => ({
      id: u.id,
      name: u.name,
      username: u.username,
      email: u.email,
      image: u.image,
      createdAt: u.createdAt.toISOString(),
      _count: {
        followers: u._count.followedBy,
        following: u._count.following,
        tweets: u._count.tweets,
      },
    }));
  } catch (error) {
    console.error("Error getting users:", error);
    return [];
  }
}

// Get tweets for Feed ("For you" or "Following")
export async function getTweets(
  tab: "for-you" | "following" = "for-you",
  currentUserId?: string
): Promise<TweetType[]> {
  try {
    let whereClause: Record<string, unknown> = {};

    if (tab === "following" && currentUserId) {
      // Find who current user is following
      const followingList = await prisma.follows.findMany({
        where: { followerId: currentUserId },
        select: { followingId: true },
      });
      const followingIds = followingList.map((f) => f.followingId);

      // Include tweets from followed users OR own tweets
      whereClause = {
        userId: { in: [...followingIds, currentUserId] },
      };
    }

    const tweets = await prisma.tweet.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
          },
        },
        likes: {
          select: {
            userId: true,
          },
        },
        _count: {
          select: {
            likes: true,
            replies: true,
          },
        },
      },
    });

    return tweets.map((t, idx) => {
      // Generate pseudo-deterministic views and retweets based on tweet id for rich realism
      const seedNum = (t.id.charCodeAt(0) + idx * 7) % 50;
      const views = (1.2 + seedNum * 0.3).toFixed(1) + "K";
      const retweets = seedNum % 9;

      return {
        id: t.id,
        body: t.body,
        createdAt: t.createdAt.toISOString(),
        userId: t.userId,
        parentId: t.parentId,
        user: t.user,
        _count: {
          likes: t._count.likes,
          replies: t._count.replies,
        },
        isLikedByMe: currentUserId
          ? t.likes.some((l) => l.userId === currentUserId)
          : false,
        viewsCount: views,
        retweetsCount: retweets,
      };
    });
  } catch (error) {
    console.error("Error fetching tweets:", error);
    return [];
  }
}

// Create a new Tweet
export async function createTweet(
  body: string,
  userId: string,
  parentId?: string | null
) {
  if (!body.trim() || !userId) {
    throw new Error("Tweet body and user are required");
  }

  try {
    const newTweet = await prisma.tweet.create({
      data: {
        body: body.trim(),
        userId,
        parentId: parentId || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
          },
        },
        _count: {
          select: {
            likes: true,
            replies: true,
          },
        },
      },
    });

    try {
      revalidatePath("/");
    } catch {
      // Gracefully continue when invoked outside request store (e.g. tests or custom contexts)
    }

    return {
      success: true,
      tweet: {
        id: newTweet.id,
        body: newTweet.body,
        createdAt: newTweet.createdAt.toISOString(),
        userId: newTweet.userId,
        parentId: newTweet.parentId,
        user: newTweet.user,
        _count: {
          likes: 0,
          replies: 0,
        },
        isLikedByMe: false,
        viewsCount: "1",
        retweetsCount: 0,
      } as TweetType,
    };
  } catch (error) {
    console.error("Error creating tweet:", error);
    return { success: false, error: "Failed to create tweet" };
  }
}

// Toggle Like
export async function toggleLike(tweetId: string, userId: string) {
  if (!tweetId || !userId) {
    return { success: false, error: "Invalid parameters" };
  }

  try {
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_tweetId: {
          userId,
          tweetId,
        },
      },
    });

    if (existingLike) {
      await prisma.like.delete({
        where: {
          id: existingLike.id,
        },
      });
      return { success: true, isLiked: false };
    } else {
      await prisma.like.create({
        data: {
          userId,
          tweetId,
        },
      });
      return { success: true, isLiked: true };
    }
  } catch (error) {
    console.error("Error toggling like:", error);
    return { success: false, error: "Failed to toggle like" };
  }
}

// Toggle Follow
export async function toggleFollow(targetUserId: string, currentUserId: string) {
  if (!targetUserId || !currentUserId || targetUserId === currentUserId) {
    return { success: false, error: "Invalid user parameters" };
  }

  try {
    const existingFollow = await prisma.follows.findUnique({
      where: {
        followerId_followingId: {
          followerId: currentUserId,
          followingId: targetUserId,
        },
      },
    });

    if (existingFollow) {
      await prisma.follows.delete({
        where: {
          followerId_followingId: {
            followerId: currentUserId,
            followingId: targetUserId,
          },
        },
      });
      return { success: true, isFollowing: false };
    } else {
      await prisma.follows.create({
        data: {
          followerId: currentUserId,
          followingId: targetUserId,
        },
      });
      return { success: true, isFollowing: true };
    }
  } catch (error) {
    console.error("Error toggling follow:", error);
    return { success: false, error: "Failed to toggle follow" };
  }
}

// Get Follow Suggestions ("Who to follow")
export async function getWhoToFollow(currentUserId?: string) {
  try {
    const users = await prisma.user.findMany({
      where: currentUserId ? { id: { not: currentUserId } } : undefined,
      take: 4,
      include: {
        followedBy: currentUserId
          ? {
              where: { followerId: currentUserId },
            }
          : false,
      },
    });

    return users.map((u) => ({
      id: u.id,
      name: u.name,
      username: u.username,
      image: u.image,
      isFollowing: currentUserId ? (u.followedBy && u.followedBy.length > 0) : false,
    }));
  } catch (error) {
    console.error("Error getting who to follow:", error);
    return [];
  }
}
