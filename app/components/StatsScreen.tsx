"use client";

import React, { useState } from "react";
import {
  CHART_META,
  type ChartTab,
  type LanguageId,
  type LanguageRow,
  type PerformancePointRow,
  type ScreenId,
} from "../data/mylingoData";
import { CountryFlag } from "./Illustrations";
import { BottomNav } from "./BottomNav";

interface StatsScreenProps {
  userEmail: string;
  languages: LanguageRow[];
  wordsCount: number;
  performancePoints: PerformancePointRow[];
  selectedLanguage: LanguageId;
  gems: number;
  streak: number;
  onNavigate: (screen: ScreenId) => void;
}

export function StatsScreen({
  userEmail,
  languages,
  wordsCount,
  performancePoints,
  selectedLanguage,
  gems,
  streak,
  onNavigate,
}: StatsScreenProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>("theory");
  const [showNotif, setShowNotif] = useState(false);

  const meta = CHART_META[activeTab];
  const points = performancePoints.filter((pt) => pt.tab === activeTab);
  const currentLang = languages.find((l) => l.id === selectedLanguage);

  const width = 280;
  const height = 118;
  const padX = 14;
  const padY = 14;
  const coords = points.map((pt, idx) => {
    const x =
      points.length > 1
        ? padX + (idx / (points.length - 1)) * (width - padX * 2)
        : width / 2;
    const y = height - padY - ((pt.value - 20) / 85) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const linePath = coords
    .map((c, idx) => (idx === 0 ? `M ${c.x} ${c.y}` : `L ${c.x} ${c.y}`))
    .join(" ");
  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z`
      : "";

  const displayScore = activeTab === "lexicon" ? `${wordsCount} words` : meta.score;

  return (
    <div className="flex flex-col h-full bg-[#18181A] text-white relative overflow-hidden select-none">
      {/* Header */}
      <header className="px-5 pt-4 pb-2 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#E8C49B] flex items-center justify-center overflow-hidden ring-2 ring-white/15 shrink-0">
            <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
              <circle cx="20" cy="15" r="7" fill="#F9D2B9" />
              <path d="M12 14 C13 8 27 8 28 14 C25 11 15 11 12 14 Z" fill="#4A3428" />
              <path d="M9 36 C9 27 14 23 20 23 C26 23 31 27 31 36 Z" fill="#3B4252" />
            </svg>
          </div>
          <div>
            <p className="text-[13.5px] font-semibold tracking-tight text-white max-w-[155px] truncate">
              {userEmail}
            </p>
            <p className="text-[11px] text-white/50">Supabase synced</p>
          </div>
        </div>

        <div className="flex items-center gap-2 relative">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            aria-label="Browse lessons"
            className="w-9 h-9 rounded-full bg-white text-[#18181A] flex items-center justify-center shadow hover:scale-105 transition-transform cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setShowNotif((prev) => !prev)}
            aria-label="Notifications"
            className="w-9 h-9 rounded-full bg-white text-[#18181A] flex items-center justify-center shadow hover:scale-105 transition-transform cursor-pointer relative"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="absolute top-2 right-2.5 w-1.5 h-1.5 rounded-full bg-[#EE5B47]" />
          </button>

          {showNotif && (
            <div className="absolute right-0 top-11 w-52 rounded-2xl bg-[#26262A] border border-white/10 p-3 text-[11.5px] shadow-xl z-40">
              <p className="font-bold text-white">Daily Goal Ready 🔥</p>
              <p className="mt-1 text-white/65">
                Keep your {streak}-day {currentLang?.name ?? selectedLanguage} streak alive!
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Title */}
      <div className="px-5 pt-2 pb-3">
        <h1 className="text-[23px] font-bold tracking-tight text-white">Performance Chart</h1>
        <p className="text-[11.5px] text-white/55 mt-0.5">
          Track your results from Supabase.
        </p>
      </div>

      {/* Main Lavender Chart Card */}
      <div className="flex-1 px-4 pb-3 overflow-y-auto no-scrollbar">
        <div className="rounded-[26px] bg-gradient-to-br from-[#8885FA] to-[#6B68E8] p-3.5 text-white shadow-[0_14px_30px_-10px_rgba(115,112,240,0.45)]">
          {/* Segmented Pill Tabs: Theory / Practice / Lexicon */}
          <div className="flex items-center justify-between gap-1.5 bg-white/20 p-1 rounded-full">
            {(["theory", "practice", "lexicon"] as ChartTab[]).map((tabKey) => {
              const tabInfo = CHART_META[tabKey];
              const isSelected = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  onClick={() => setActiveTab(tabKey)}
                  className={`flex-1 h-8 rounded-full text-[11.5px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-[#18181A] shadow-sm"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: tabInfo.dotColor }}
                  />
                  <span>{tabInfo.label}</span>
                </button>
              );
            })}
          </div>

          {/* Metric Header */}
          <div className="mt-3.5 px-1 flex items-end justify-between">
            <div>
              <p className="text-[11px] font-medium text-white/75">{meta.summary}</p>
              <p className="text-[26px] font-extrabold leading-tight tracking-tight mt-0.5">
                {displayScore}
              </p>
            </div>
            <span className="text-[11px] font-bold bg-white/20 px-2.5 py-1 rounded-full">
              {meta.delta}
            </span>
          </div>

          {/* Chart SVG */}
          <div className="mt-2 rounded-2xl bg-[#18181A]/20 p-2">
            {coords.length === 0 ? (
              <div className="h-[112px] flex items-center justify-center text-xs text-white/70">
                No chart points in Supabase
              </div>
            ) : (
              <>
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[112px] overflow-visible">
                  <defs>
                    <linearGradient id="chartAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {[30, 62, 94].map((gy) => (
                    <line
                      key={gy}
                      x1={padX}
                      y1={gy}
                      x2={width - padX}
                      y2={gy}
                      stroke="rgba(255,255,255,0.14)"
                      strokeDasharray="3 4"
                    />
                  ))}
                  <path d={areaPath} fill="url(#chartAreaGrad)" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {coords.map((pt, i) => (
                    <g key={pt.day}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={i === coords.length - 1 ? 5 : 3.2}
                        fill={i === coords.length - 1 ? "#F5C74F" : "#FFFFFF"}
                        stroke="#6B68E8"
                        strokeWidth="1.5"
                      />
                    </g>
                  ))}
                </svg>
                <div className="flex items-center justify-between px-2 pt-1 text-[10px] font-semibold text-white/75">
                  {points.map((p) => (
                    <span key={p.day}>{p.day}</span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Secondary Compact Summary Tiles */}
        <div className="grid grid-cols-2 gap-2.5 mt-3">
          <div className="rounded-[20px] bg-[#222226] border border-white/[0.06] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white/55">Active Course</span>
              <CountryFlag id={selectedLanguage} className="w-4 h-4" />
            </div>
            <p className="mt-1.5 text-sm font-bold">{currentLang?.name ?? selectedLanguage}</p>
            <p className="text-[11px] text-[#D5EE8C] font-semibold mt-0.5">
              {currentLang?.greeting ?? ""}
            </p>
          </div>
          <div className="rounded-[20px] bg-[#222226] border border-white/[0.06] p-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-white/55">Gems Earned</span>
              <span aria-hidden="true">💎</span>
            </div>
            <p className="mt-1.5 text-sm font-bold">{gems}</p>
            <p className="text-[11px] text-[#F5C74F] font-semibold mt-0.5">
              🔥 {streak} day streak
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Dock */}
      <BottomNav activeScreen="stats" onNavigate={onNavigate} />
    </div>
  );
}
