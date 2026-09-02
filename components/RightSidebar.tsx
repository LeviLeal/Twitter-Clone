"use client";

import React, { useState } from "react";
import { Search, MoreHorizontal, X, BadgeCheck } from "lucide-react";
import { Avatar } from "./Avatar";
import { TrendingTopic } from "../lib/types";

interface FollowSuggestion {
  id: string;
  name: string;
  username: string;
  image?: string | null;
  isFollowing?: boolean;
}

interface RightSidebarProps {
  whoToFollow: FollowSuggestion[];
  onToggleFollow?: (targetUserId: string) => Promise<void>;
}

const DEFAULT_TRENDS: TrendingTopic[] = [
  {
    category: "Technology · Trending",
    topic: "#NextJS16",
    postsCount: "48.2K posts",
  },
  {
    category: "Programming · Trending",
    topic: "Prisma v7",
    postsCount: "29.4K posts",
  },
  {
    category: "Artificial Intelligence · Trending",
    topic: "#ClaudeAndDeepMind",
    postsCount: "112.8K posts",
  },
  {
    category: "Entertainment · Trending",
    topic: "Interstellar 2",
    postsCount: "85.1K posts",
  },
  {
    category: "Sports · Trending",
    topic: "Champions League",
    postsCount: "240.5K posts",
  },
];

export function RightSidebar({
  whoToFollow,
  onToggleFollow,
}: RightSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [followingMap, setFollowingMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    whoToFollow.forEach((u) => {
      initial[u.id] = !!u.isFollowing;
    });
    return initial;
  });

  const handleFollowClick = async (userId: string) => {
    const currentState = followingMap[userId] || false;
    const nextState = !currentState;
    setFollowingMap((prev) => ({ ...prev, [userId]: nextState }));

    if (onToggleFollow) {
      await onToggleFollow(userId);
    }
  };

  return (
    <aside className="hidden lg:flex flex-col gap-4 w-[290px] xl:w-[350px] px-3 py-3 shrink-0 h-fit sticky top-0">
      {/* 1. Search Bar */}
      <div className="sticky top-0 bg-black pt-1 pb-1 z-10">
        <div className="relative flex items-center bg-[#202327] rounded-full text-[#71767b] focus-within:text-[#1d9bf0] focus-within:bg-black focus-within:ring-1 focus-within:ring-[#1d9bf0] transition-all">
          <div className="pl-4 pr-3 flex items-center pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-[#e7e9ea] text-sm py-2.5 outline-none placeholder-[#71767b]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="pr-3 text-[#71767b] hover:text-[#e7e9ea] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Subscribe to Premium Card */}
      <div className="bg-[#16181c] border border-[#2f3336] rounded-2xl p-4 flex flex-col gap-2.5">
        <h2 className="text-xl font-extrabold text-[#e7e9ea] leading-tight">
          Subscribe to Premium
        </h2>
        <p className="text-sm text-[#e7e9ea]/90 leading-snug">
          Subscribe to unlock new features and if eligible, receive a share of ads revenue.
        </p>
        <button className="w-fit bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold px-4 py-2 rounded-full text-sm transition-colors cursor-pointer mt-1">
          Subscribe
        </button>
      </div>

      {/* 3. What's happening (Trending Topics) */}
      <div className="bg-[#16181c] border border-[#2f3336] rounded-2xl overflow-hidden">
        <div className="px-4 pt-3 pb-2">
          <h2 className="text-xl font-extrabold text-[#e7e9ea]">
            What&apos;s happening
          </h2>
        </div>

        <div className="flex flex-col">
          {DEFAULT_TRENDS.map((trend, i) => (
            <div
              key={i}
              className="px-4 py-3 hover:bg-[#1d1f23] transition-colors cursor-pointer flex items-start justify-between group"
            >
              <div className="flex flex-col">
                <span className="text-xs text-[#71767b]">{trend.category}</span>
                <span className="text-sm font-bold text-[#e7e9ea] group-hover:underline">
                  {trend.topic}
                </span>
                <span className="text-xs text-[#71767b] mt-0.5">
                  {trend.postsCount}
                </span>
              </div>
              <button
                className="p-1.5 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] text-[#71767b] rounded-full transition-colors opacity-0 group-hover:opacity-100"
                title="More"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          ))}

          <button className="px-4 py-3 text-left text-sm text-[#1d9bf0] hover:bg-[#1d1f23] transition-colors cursor-pointer">
            Show more
          </button>
        </div>
      </div>

      {/* 4. Who to follow */}
      {whoToFollow.length > 0 && (
        <div className="bg-[#16181c] border border-[#2f3336] rounded-2xl overflow-hidden">
          <div className="px-4 pt-3 pb-2">
            <h2 className="text-xl font-extrabold text-[#e7e9ea]">
              Who to follow
            </h2>
          </div>

          <div className="flex flex-col">
            {whoToFollow.map((user) => {
              const isFollowing = followingMap[user.id] ?? !!user.isFollowing;
              return (
                <div
                  key={user.id}
                  className="px-4 py-3 hover:bg-[#1d1f23] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={user.name} image={user.image} size="md" />
                    <div className="min-w-0 flex flex-col">
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-bold text-[#e7e9ea] hover:underline truncate">
                          {user.name}
                        </span>
                        <BadgeCheck className="w-3.5 h-3.5 text-[#1d9bf0] fill-[#1d9bf0]/20 shrink-0" />
                      </div>
                      <span className="text-xs text-[#71767b] truncate">
                        @{user.username}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleFollowClick(user.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      isFollowing
                        ? "border border-[#536471] text-[#e7e9ea] hover:border-red-600 hover:text-red-500 hover:bg-red-500/10"
                        : "bg-[#eff3f4] text-black hover:bg-[#d7dbdc]"
                    }`}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </button>
                </div>
              );
            })}

            <button className="px-4 py-3 text-left text-sm text-[#1d9bf0] hover:bg-[#1d1f23] transition-colors cursor-pointer">
              Show more
            </button>
          </div>
        </div>
      )}

      {/* 5. Footer Links */}
      <footer className="px-4 text-xs text-[#71767b] flex flex-wrap gap-x-3 gap-y-1 pb-8">
        <a href="#" className="hover:underline">Terms of Service</a>
        <a href="#" className="hover:underline">Privacy Policy</a>
        <a href="#" className="hover:underline">Cookie Policy</a>
        <a href="#" className="hover:underline">Accessibility</a>
        <a href="#" className="hover:underline">Ads info</a>
        <span>© 2026 X Corp.</span>
      </footer>
    </aside>
  );
}
