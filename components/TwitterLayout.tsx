"use client";

import React, { useState, useTransition } from "react";
import { Sidebar } from "./Sidebar";
import { FeedHeader } from "./FeedHeader";
import { TweetBox } from "./TweetBox";
import { TweetCard } from "./TweetCard";
import { RightSidebar } from "./RightSidebar";
import { TweetType, UserType } from "../lib/types";
import {
  createTweet,
  toggleLike,
  toggleFollow,
  getTweets,
} from "../app/actions";
import { X, Loader2 } from "lucide-react";

interface TwitterLayoutProps {
  initialUsers: UserType[];
  initialTweets: TweetType[];
  initialWhoToFollow: {
    id: string;
    name: string;
    username: string;
    image?: string | null;
    isFollowing?: boolean;
  }[];
}

export function TwitterLayout({
  initialUsers,
  initialTweets,
  initialWhoToFollow,
}: TwitterLayoutProps) {
  const [users] = useState<UserType[]>(initialUsers);
  const [currentUser, setCurrentUser] = useState<UserType | null>(
    initialUsers.length > 0 ? initialUsers[0] : null
  );
  const [activeTab, setActiveTab] = useState<"for-you" | "following">("for-you");
  const [tweets, setTweets] = useState<TweetType[]>(initialTweets);
  const [whoToFollow, setWhoToFollow] = useState(initialWhoToFollow);
  const [isPending, startTransition] = useTransition();
  const [showComposeModal, setShowComposeModal] = useState(false);

  // Handle Tab Switch
  const handleTabChange = (newTab: "for-you" | "following") => {
    setActiveTab(newTab);
    startTransition(async () => {
      const fetched = await getTweets(newTab, currentUser?.id);
      setTweets(fetched);
    });
  };

  // Handle User Switching
  const handleSelectUser = (user: UserType) => {
    setCurrentUser(user);
    startTransition(async () => {
      const fetched = await getTweets(activeTab, user.id);
      setTweets(fetched);
    });
  };

  // Handle Tweet Creation
  const handlePostTweet = async (body: string): Promise<boolean> => {
    if (!currentUser) return false;

    // Optimistic tweet insertion
    const tempId = "temp-" + Date.now();
    const optimisticTweet: TweetType = {
      id: tempId,
      body,
      createdAt: new Date().toISOString(),
      userId: currentUser.id,
      parentId: null,
      user: {
        id: currentUser.id,
        name: currentUser.name,
        username: currentUser.username,
        image: currentUser.image,
      },
      _count: {
        likes: 0,
        replies: 0,
      },
      isLikedByMe: false,
      viewsCount: "1",
      retweetsCount: 0,
    };

    setTweets((prev) => [optimisticTweet, ...prev]);

    try {
      const res = await createTweet(body, currentUser.id);
      if (res.success && res.tweet) {
        // Replace temp tweet with real saved tweet
        setTweets((prev) =>
          prev.map((t) => (t.id === tempId ? (res.tweet as TweetType) : t))
        );
        return true;
      } else {
        // Revert on error
        setTweets((prev) => prev.filter((t) => t.id !== tempId));
        return false;
      }
    } catch {
      setTweets((prev) => prev.filter((t) => t.id !== tempId));
      return false;
    }
  };

  // Handle Like Toggle
  const handleLikeToggle = async (tweetId: string) => {
    if (!currentUser) return;
    await toggleLike(tweetId, currentUser.id);
  };

  // Handle Follow Toggle
  const handleFollowToggle = async (targetUserId: string) => {
    if (!currentUser) return;
    await toggleFollow(targetUserId, currentUser.id);
    setWhoToFollow((prev) =>
      prev.map((u) =>
        u.id === targetUserId ? { ...u, isFollowing: !u.isFollowing } : u
      )
    );
  };

  return (
    <div className="min-h-screen bg-black text-[#e7e9ea] flex justify-center selection:bg-[#1d9bf0]/30 selection:text-white">
      <div className="flex w-full max-w-[1265px] justify-between">
        {/* Left Column: Navigation Sidebar */}
        <Sidebar
          currentUser={currentUser}
          users={users}
          onSelectUser={handleSelectUser}
          onOpenCompose={() => setShowComposeModal(true)}
        />

        {/* Center Column: Feed */}
        <main className="flex-1 min-w-0 max-w-[600px] border-r border-[#2f3336] min-h-screen flex flex-col">
          {/* Sticky Header */}
          <FeedHeader activeTab={activeTab} onTabChange={handleTabChange} />

          {/* Tweet Composer */}
          <TweetBox currentUser={currentUser} onPostTweet={handlePostTweet} />

          {/* Feed Tweets List */}
          <div className="flex-1 flex flex-col">
            {isPending && (
              <div className="flex justify-center py-6">
                <Loader2 className="w-6 h-6 text-[#1d9bf0] animate-spin" />
              </div>
            )}

            {tweets.length === 0 && !isPending && (
              <div className="p-8 text-center flex flex-col items-center gap-2">
                <p className="text-lg font-bold text-[#e7e9ea]">
                  {activeTab === "following"
                    ? "No tweets from people you follow yet"
                    : "Welcome to your feed!"}
                </p>
                <p className="text-sm text-[#71767b] max-w-sm">
                  {activeTab === "following"
                    ? "Follow more accounts on the right or post your thoughts to get started."
                    : "Be the first to share an update with the community."}
                </p>
              </div>
            )}

            {tweets.map((tweet) => (
              <TweetCard
                key={tweet.id}
                tweet={tweet}
                currentUserId={currentUser?.id}
                onLikeToggle={handleLikeToggle}
              />
            ))}
          </div>
        </main>

        {/* Right Column: Widgets */}
        <RightSidebar
          whoToFollow={whoToFollow.filter((u) => u.id !== currentUser?.id)}
          onToggleFollow={handleFollowToggle}
        />
      </div>

      {/* Modal Composer (when triggered from Sidebar Post button) */}
      {showComposeModal && (
        <div className="fixed inset-0 z-50 bg-white/10 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
          <div
            className="fixed inset-0 -z-10"
            onClick={() => setShowComposeModal(false)}
          />
          <div className="w-full max-w-[600px] bg-black border border-[#2f3336] rounded-2xl shadow-2xl p-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center pb-3 border-b border-[#2f3336]/60">
              <button
                onClick={() => setShowComposeModal(false)}
                className="p-1.5 hover:bg-[#181818] rounded-full text-[#e7e9ea] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-[#71767b]">
                New Post as @{currentUser?.username}
              </span>
            </div>
            <div className="pt-2">
              <TweetBox
                currentUser={currentUser}
                placeholder="What is happening?!"
                onPostTweet={async (body) => {
                  const res = await handlePostTweet(body);
                  if (res) setShowComposeModal(false);
                  return res;
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
