"use client";

import React from "react";
import { Sparkles, Settings } from "lucide-react";

interface FeedHeaderProps {
  activeTab: "for-you" | "following";
  onTabChange: (tab: "for-you" | "following") => void;
}

export function FeedHeader({ activeTab, onTabChange }: FeedHeaderProps) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-black/80 border-b border-[#2f3336]">
      <div className="flex items-center justify-between px-4 pt-3 pb-1">
        <h1 className="text-xl font-bold text-[#e7e9ea]">Home</h1>
        <button
          className="p-2 hover:bg-[#181818] rounded-full transition-colors duration-200 text-[#e7e9ea]/80 hover:text-[#e7e9ea] cursor-pointer"
          title="Timeline settings"
        >
          <Sparkles className="w-5 h-5" />
        </button>
      </div>

      <div className="flex border-t border-[#2f3336]/40">
        <button
          onClick={() => onTabChange("for-you")}
          className="flex-1 hover:bg-[#181818]/60 transition-colors py-3.5 flex justify-center items-center relative cursor-pointer group"
        >
          <div className="relative inline-flex flex-col items-center">
            <span
              className={`text-sm tracking-wide ${
                activeTab === "for-you"
                  ? "font-bold text-[#e7e9ea]"
                  : "font-medium text-[#71767b] group-hover:text-[#e7e9ea]"
              }`}
            >
              For you
            </span>
            {activeTab === "for-you" && (
              <div className="absolute -bottom-3.5 w-14 h-1 bg-[#1d9bf0] rounded-full shadow-[0_0_8px_rgba(29,155,240,0.5)]" />
            )}
          </div>
        </button>

        <button
          onClick={() => onTabChange("following")}
          className="flex-1 hover:bg-[#181818]/60 transition-colors py-3.5 flex justify-center items-center relative cursor-pointer group"
        >
          <div className="relative inline-flex flex-col items-center">
            <span
              className={`text-sm tracking-wide ${
                activeTab === "following"
                  ? "font-bold text-[#e7e9ea]"
                  : "font-medium text-[#71767b] group-hover:text-[#e7e9ea]"
              }`}
            >
              Following
            </span>
            {activeTab === "following" && (
              <div className="absolute -bottom-3.5 w-16 h-1 bg-[#1d9bf0] rounded-full shadow-[0_0_8px_rgba(29,155,240,0.5)]" />
            )}
          </div>
        </button>
      </div>
    </header>
  );
}
