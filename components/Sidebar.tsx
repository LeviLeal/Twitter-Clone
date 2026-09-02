"use client";

import React, { useState } from "react";
import {
  Home,
  Search,
  Bell,
  Mail,
  Bookmark,
  User,
  MoreHorizontal,
  Feather,
  Check,
  Sparkles,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { UserType } from "../lib/types";
import { Avatar } from "./Avatar";

interface SidebarProps {
  currentUser: UserType | null;
  users: UserType[];
  onSelectUser: (user: UserType) => void;
  onOpenCompose?: () => void;
}

export function Sidebar({
  currentUser,
  users,
  onSelectUser,
  onOpenCompose,
}: SidebarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  const navItems = [
    { label: "Home", icon: Home, badge: null },
    { label: "Explore", icon: Search, badge: null },
    { label: "Notifications", icon: Bell, badge: 3 },
    { label: "Messages", icon: Mail, badge: 1 },
    { label: "Bookmarks", icon: Bookmark, badge: null },
    { label: "Profile", icon: User, badge: null },
    { label: "More", icon: MoreHorizontal, badge: null },
  ];

  return (
    <aside className="w-[68px] xl:w-[275px] h-screen sticky top-0 flex flex-col justify-between px-2 xl:px-4 py-3 select-none border-r border-[#2f3336]/60 shrink-0 z-30">
      <div className="flex flex-col items-center xl:items-start gap-1">
        {/* X / Twitter Logo */}
        <div className="p-3 hover:bg-[#181818] rounded-full cursor-pointer transition-colors duration-200 w-fit flex items-center justify-center">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="w-8 h-8 fill-current text-[#e7e9ea]">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1 w-full mt-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;

            return (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                className={`flex items-center gap-4 p-3 rounded-full hover:bg-[#181818] transition-colors duration-200 group w-full xl:w-fit cursor-pointer text-left ${
                  isActive ? "font-bold text-[#e7e9ea]" : "text-[#e7e9ea]/90 font-normal"
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <Icon
                    className={`w-7 h-7 transition-transform duration-200 group-hover:scale-105 ${
                      isActive ? "stroke-[2.5px]" : "stroke-[1.8px]"
                    }`}
                  />
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 bg-[#1d9bf0] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-black">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="hidden xl:inline text-xl leading-none tracking-normal">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Large Post Button */}
        <button
          onClick={onOpenCompose}
          className="mt-3 w-full bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white font-bold p-3.5 xl:py-3.5 xl:px-8 rounded-full transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center cursor-pointer active:scale-98"
        >
          <Feather className="w-6 h-6 xl:hidden" />
          <span className="hidden xl:inline text-base tracking-wide">Post</span>
        </button>
      </div>

      {/* User Account Avatar & Switcher */}
      <div className="relative w-full">
        {showUserMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setShowUserMenu(false)}
            />
            <div className="absolute bottom-full left-0 mb-3 w-[260px] bg-black border border-[#2f3336] rounded-2xl shadow-[0_0_15px_rgba(255,255,255,0.1)] p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-[#2f3336] mb-1">
                <p className="text-xs font-semibold text-[#71767b] uppercase tracking-wider">
                  Switch Active Account
                </p>
              </div>

              <div className="flex flex-col gap-1">
                {users.map((user) => {
                  const isSelected = currentUser?.id === user.id;
                  return (
                    <button
                      key={user.id}
                      onClick={() => {
                        onSelectUser(user);
                        setShowUserMenu(false);
                      }}
                      className={`flex items-center justify-between p-2.5 rounded-xl hover:bg-[#181818] transition-colors w-full text-left cursor-pointer ${
                        isSelected ? "bg-[#181818]/60" : ""
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Avatar name={user.name} image={user.image} size="sm" />
                        <div className="min-w-0 flex flex-col">
                          <span className="text-sm font-bold text-[#e7e9ea] truncate">
                            {user.name}
                          </span>
                          <span className="text-xs text-[#71767b] truncate">
                            @{user.username}
                          </span>
                        </div>
                      </div>
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#1d9bf0] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 pt-2 border-t border-[#2f3336]">
                <button
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#181818] text-red-400 hover:text-red-300 transition-colors w-full text-left cursor-pointer text-sm font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  Log out @{currentUser?.username || "user"}
                </button>
              </div>
            </div>
          </>
        )}

        {currentUser && (
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center justify-between p-2.5 rounded-full hover:bg-[#181818] transition-colors duration-200 cursor-pointer w-full group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Avatar
                name={currentUser.name}
                image={currentUser.image}
                size="md"
              />
              <div className="hidden xl:flex flex-col text-left min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold text-[#e7e9ea] truncate">
                    {currentUser.name}
                  </span>
                </div>
                <span className="text-xs text-[#71767b] truncate">
                  @{currentUser.username}
                </span>
              </div>
            </div>
            <MoreHorizontal className="hidden xl:block w-5 h-5 text-[#71767b] group-hover:text-[#e7e9ea] transition-colors shrink-0" />
          </button>
        )}
      </div>
    </aside>
  );
}
