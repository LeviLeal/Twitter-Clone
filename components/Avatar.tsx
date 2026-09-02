"use client";

import React from "react";

interface AvatarProps {
  name: string;
  image?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

// Generate consistent background color based on name
function getAvatarBgColor(name: string) {
  const colors = [
    "bg-sky-600",
    "bg-emerald-600",
    "bg-violet-600",
    "bg-amber-600",
    "bg-rose-600",
    "bg-indigo-600",
    "bg-pink-600",
    "bg-teal-600",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export function Avatar({ name, image, size = "md", className = "" }: AvatarProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-12 h-12 text-base",
    xl: "w-14 h-14 text-lg",
  };

  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const isDicebear = image && (image.startsWith("http") || image.startsWith("/"));
  const bgColor = getAvatarBgColor(name || "User");

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 select-none ${sizeClasses[size]} ${bgColor} ${className}`}
    >
      {isDicebear && !image?.includes("example.com") && !image?.includes("dicebear.com") ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image!}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to initials if image fails to load
            (e.target as HTMLElement).style.display = "none";
          }}
        />
      ) : (
        <span className="font-semibold text-white tracking-wider">{initials}</span>
      )}
    </div>
  );
}
