"use client";

import React from "react";
import type { ScreenId } from "../data/mylingoData";

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export function BottomNav({ activeScreen, onNavigate }: BottomNavProps) {
  const items: { id: ScreenId; label: string; icon: React.ReactNode }[] = [
    {
      id: "home",
      label: "Lessons",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill={activeScreen === "home" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5 12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-6v6H4.5A1.5 1.5 0 0 1 3 20v-9.5Z" />
        </svg>
      ),
    },
    {
      id: "words",
      label: "Words",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M9 7h6" />
          <path d="M9 11h4" />
        </svg>
      ),
    },
    {
      id: "language",
      label: "Languages",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
        </svg>
      ),
    },
    {
      id: "stats",
      label: "Progress",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="3" width="16" height="18" rx="4" />
          <path d="M8.5 15v-3" />
          <path d="M12 15V9" />
          <path d="M15.5 15v-5" />
        </svg>
      ),
    },
    {
      id: "onboarding",
      label: "Intro",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[21px] h-[21px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="4" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      ),
    },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="mx-3 mb-3 rounded-[26px] bg-[#222225]/95 border border-white/[0.08] backdrop-blur-md px-4 py-2.5 flex items-center justify-around shadow-[0_10px_25px_rgba(0,0,0,0.45)]"
    >
      {items.map((item) => {
        const isActive = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-label={item.label}
            title={item.label}
            className={`relative flex flex-col items-center justify-center w-11 h-10 rounded-2xl transition-all cursor-pointer ${
              isActive
                ? "text-[#EE5B47] scale-110"
                : "text-white/50 hover:text-white/85"
            }`}
          >
            {item.icon}
            {isActive && (
              <span className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#EE5B47]" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
