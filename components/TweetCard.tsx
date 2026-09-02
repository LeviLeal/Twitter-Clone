"use client";

import React, { useState } from "react";
import {
  MessageCircle,
  Repeat2,
  Heart,
  BarChart2,
  Bookmark,
  Share,
  MoreHorizontal,
  BadgeCheck,
  Check,
} from "lucide-react";
import { TweetType } from "../lib/types";
import { Avatar } from "./Avatar";

interface TweetCardProps {
  tweet: TweetType;
  currentUserId?: string;
  onLikeToggle?: (tweetId: string) => Promise<void>;
  onReplyClick?: (tweet: TweetType) => void;
}

function formatRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return "just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// Highlight hashtags and mentions in tweet body
function renderFormattedBody(text: string) {
  const parts = text.split(/(\s+)/);
  return parts.map((part, index) => {
    if (part.startsWith("#") && part.length > 1) {
      return (
        <span
          key={index}
          className="text-[#1d9bf0] hover:underline cursor-pointer font-normal"
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </span>
      );
    }
    if (part.startsWith("@") && part.length > 1) {
      return (
        <span
          key={index}
          className="text-[#1d9bf0] hover:underline cursor-pointer font-normal"
          onClick={(e) => e.stopPropagation()}
        >
          {part}
        </span>
      );
    }
    return part;
  });
}

export function TweetCard({
  tweet,
  onLikeToggle,
  onReplyClick,
}: TweetCardProps) {
  const [isLiked, setIsLiked] = useState(tweet.isLikedByMe);
  const [likesCount, setLikesCount] = useState(tweet._count.likes);
  const [isRetweeted, setIsRetweeted] = useState(false);
  const [retweetCount, setRetweetCount] = useState(tweet.retweetsCount || 0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const newLikedState = !isLiked;
    setIsLiked(newLikedState);
    setLikesCount((prev) => (newLikedState ? prev + 1 : Math.max(0, prev - 1)));

    if (onLikeToggle) {
      await onLikeToggle(tweet.id);
    }
  };

  const handleRetweet = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newRetweetState = !isRetweeted;
    setIsRetweeted(newRetweetState);
    setRetweetCount((prev) => (newRetweetState ? prev + 1 : Math.max(0, prev - 1)));
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(
        typeof window !== "undefined"
          ? `${window.location.origin}/tweet/${tweet.id}`
          : ""
      );
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2000);
    }
  };

  return (
    <article className="border-b border-[#2f3336] p-4 hover:bg-[#181818]/30 transition-colors duration-150 flex gap-3 cursor-pointer relative">
      {/* Toast Notification */}
      {copiedToast && (
        <div className="absolute top-2 right-4 bg-[#1d9bf0] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg z-20 animate-in fade-in duration-200 flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5" />
          Copied to clipboard!
        </div>
      )}

      {/* Avatar */}
      <div className="pt-0.5 shrink-0">
        <Avatar
          name={tweet.user.name}
          image={tweet.user.image}
          size="md"
        />
      </div>

      {/* Tweet Main Content */}
      <div className="flex-1 min-w-0">
        {/* Header (Author, handle, timestamp, menu) */}
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
            <span className="font-bold text-[#e7e9ea] hover:underline truncate cursor-pointer text-[15px]">
              {tweet.user.name}
            </span>
            <BadgeCheck className="w-4 h-4 text-[#1d9bf0] fill-[#1d9bf0]/20 shrink-0" />
            <span className="text-[#71767b] text-sm truncate">
              @{tweet.user.username}
            </span>
            <span className="text-[#71767b] text-xs">·</span>
            <time className="text-[#71767b] text-sm hover:underline shrink-0">
              {formatRelativeTime(tweet.createdAt)}
            </time>
          </div>

          <button
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] rounded-full text-[#71767b] transition-colors cursor-pointer"
            title="More"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Parent / Reply context indicator */}
        {tweet.parentId && (
          <div className="text-xs text-[#71767b] mb-1">
            Replying to <span className="text-[#1d9bf0]">@author</span>
          </div>
        )}

        {/* Tweet Body */}
        <p className="text-[#e7e9ea] text-[15px] leading-normal mt-1 whitespace-pre-wrap break-words">
          {renderFormattedBody(tweet.body)}
        </p>

        {/* Interaction Bar */}
        <div className="flex items-center justify-between text-[#71767b] mt-3 max-w-[450px]">
          {/* Reply */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onReplyClick?.(tweet);
            }}
            className="flex items-center gap-1.5 text-xs hover:text-[#1d9bf0] group transition-colors cursor-pointer"
          >
            <div className="p-2 group-hover:bg-[#1d9bf0]/10 rounded-full transition-colors">
              <MessageCircle className="w-4 h-4" />
            </div>
            <span className="group-hover:text-[#1d9bf0]">
              {tweet._count.replies > 0 ? tweet._count.replies : ""}
            </span>
          </button>

          {/* Retweet */}
          <button
            onClick={handleRetweet}
            className={`flex items-center gap-1.5 text-xs group transition-colors cursor-pointer ${
              isRetweeted ? "text-[#00ba7c]" : "hover:text-[#00ba7c]"
            }`}
          >
            <div className="p-2 group-hover:bg-[#00ba7c]/10 rounded-full transition-colors">
              <Repeat2 className="w-4 h-4" />
            </div>
            <span>{retweetCount > 0 ? retweetCount : ""}</span>
          </button>

          {/* Like */}
          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 text-xs group transition-colors cursor-pointer ${
              isLiked ? "text-[#f91880]" : "hover:text-[#f91880]"
            }`}
          >
            <div className="p-2 group-hover:bg-[#f91880]/10 rounded-full transition-colors">
              <Heart
                className={`w-4 h-4 ${
                  isLiked
                    ? "fill-[#f91880] text-[#f91880] animate-heart-pop"
                    : ""
                }`}
              />
            </div>
            <span className={isLiked ? "font-semibold text-[#f91880]" : ""}>
              {likesCount > 0 ? likesCount : ""}
            </span>
          </button>

          {/* Views */}
          <div className="flex items-center gap-1.5 text-xs hover:text-[#1d9bf0] group transition-colors cursor-pointer">
            <div className="p-2 group-hover:bg-[#1d9bf0]/10 rounded-full transition-colors">
              <BarChart2 className="w-4 h-4" />
            </div>
            <span>{tweet.viewsCount || "1.2K"}</span>
          </div>

          {/* Bookmark & Share Icons */}
          <div className="flex items-center">
            <button
              onClick={handleBookmark}
              className={`p-2 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] rounded-full transition-colors cursor-pointer ${
                isBookmarked ? "text-[#1d9bf0]" : ""
              }`}
              title="Bookmark"
            >
              <Bookmark
                className={`w-4 h-4 ${isBookmarked ? "fill-[#1d9bf0]" : ""}`}
              />
            </button>
            <button
              onClick={handleShare}
              className="p-2 hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] rounded-full transition-colors cursor-pointer"
              title="Share"
            >
              <Share className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
