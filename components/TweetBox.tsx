"use client";

import React, { useState, useRef } from "react";
import {
  Image as ImageIcon,
  Smile,
  Calendar,
  MapPin,
  ListOrdered,
  Globe,
  Loader2,
} from "lucide-react";
import { UserType } from "../lib/types";
import { Avatar } from "./Avatar";

interface TweetBoxProps {
  currentUser: UserType | null;
  onPostTweet: (body: string) => Promise<boolean>;
  placeholder?: string;
}

export function TweetBox({
  currentUser,
  onPostTweet,
  placeholder = "What is happening?!",
}: TweetBoxProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const maxChars = 280;
  const charsRemaining = maxChars - content.length;
  const progressPercent = Math.min(100, (content.length / maxChars) * 100);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    // Auto-expand textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    const success = await onPostTweet(content.trim());
    setIsSubmitting(false);

    if (success) {
      setContent("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  return (
    <div className="border-b border-[#2f3336] p-4 flex gap-3">
      <div className="pt-1">
        <Avatar
          name={currentUser?.name || "User"}
          image={currentUser?.image}
          size="md"
        />
      </div>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        {/* Everyone can reply pill */}
        <div className="mb-2">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#1d9bf0] hover:bg-[#1d9bf0]/10 transition-colors cursor-pointer border border-[#2f3336]/60"
          >
            <Globe className="w-3.5 h-3.5" />
            Everyone can reply
          </button>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleInput}
          placeholder={placeholder}
          rows={2}
          maxLength={maxChars}
          className="w-full bg-transparent text-[#e7e9ea] placeholder-[#71767b] text-lg sm:text-xl resize-none outline-none focus:ring-0 leading-relaxed min-h-[50px]"
        />

        {/* Bottom Toolbar & Post Button */}
        <div className="flex items-center justify-between pt-3 border-t border-[#2f3336]/40 mt-2">
          {/* Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1 text-[#1d9bf0]">
            <button
              type="button"
              className="p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors cursor-pointer hover:text-[#1d9bf0]"
              title="Media"
            >
              <ImageIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors cursor-pointer hover:text-[#1d9bf0]"
              title="Poll"
            >
              <ListOrdered className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setContent((prev) => prev + " 🚀")}
              className="p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors cursor-pointer hover:text-[#1d9bf0]"
              title="Emoji"
            >
              <Smile className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors cursor-pointer hover:text-[#1d9bf0]"
              title="Schedule"
            >
              <Calendar className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="p-2 hover:bg-[#1d9bf0]/10 rounded-full transition-colors cursor-pointer hover:text-[#1d9bf0] opacity-60"
              title="Location"
            >
              <MapPin className="w-5 h-5" />
            </button>
          </div>

          {/* Progress & Submit */}
          <div className="flex items-center gap-3">
            {content.length > 0 && (
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs ${
                    charsRemaining < 20 ? "text-amber-500 font-bold" : "text-[#71767b]"
                  }`}
                >
                  {charsRemaining}
                </span>
                <div className="relative w-5 h-5 flex items-center justify-center">
                  <svg className="w-5 h-5 transform -rotate-90">
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke="#2f3336"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r="8"
                      stroke={charsRemaining < 20 ? "#f91880" : "#1d9bf0"}
                      strokeWidth="2"
                      strokeDasharray="50.2"
                      strokeDashoffset={50.2 - (50.2 * progressPercent) / 100}
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>
                <div className="w-px h-6 bg-[#2f3336]" />
              </div>
            )}

            <button
              type="submit"
              disabled={!content.trim() || isSubmitting}
              className={`px-5 py-1.5 rounded-full font-bold text-sm transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                content.trim() && !isSubmitting
                  ? "bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white shadow-sm"
                  : "bg-[#1d9bf0]/50 text-white/50 cursor-not-allowed"
              }`}
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Post</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
