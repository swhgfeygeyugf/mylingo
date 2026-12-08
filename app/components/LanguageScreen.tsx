"use client";

import React from "react";
import type { LanguageId, LanguageRow } from "../data/mylingoData";
import { CountryFlag } from "./Illustrations";

interface LanguageScreenProps {
  languages: LanguageRow[];
  loading: boolean;
  selectedLanguage: LanguageId;
  onSelectLanguage: (id: LanguageId) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function LanguageScreen({
  languages,
  loading,
  selectedLanguage,
  onSelectLanguage,
  onBack,
  onContinue,
}: LanguageScreenProps) {
  const foundIndex = languages.findIndex((l) => l.id === selectedLanguage);
  const selectedIndex = foundIndex >= 0 ? foundIndex : 0;

  return (
    <div className="flex flex-col h-full bg-[#18181A] text-white px-5 pt-4 pb-7 relative overflow-hidden select-none">
      {/* Top Back Button */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-full bg-white text-[#18181A] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5" />
            <path d="m11 18-6-6 6-6" />
          </svg>
        </button>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-white/45">
          Supabase • Languages
        </span>
      </div>

      {/* Heading */}
      <h1 className="mt-5 text-[27px] leading-[1.12] font-bold tracking-tight text-white">
        What Language
        <br />
        Do You want to
        <br />
        Learn?
      </h1>

      {/* Curved Dial Pill Selector */}
      <div className="relative flex-1 flex flex-col justify-center my-2 pr-5">
        {/* Right-side radial dial tick marks */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col items-end gap-[5px] pointer-events-none"
        >
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((tick) => {
            const isCenter = tick === 0;
            const isMedium = Math.abs(tick) === 2;
            return (
              <span
                key={tick}
                className={`block rounded-full transition-all ${
                  isCenter
                    ? "w-4 h-[2.5px] bg-[#EE5B47]"
                    : isMedium
                    ? "w-2.5 h-[1.5px] bg-white/35"
                    : "w-1.5 h-[1.5px] bg-white/20"
                }`}
              />
            );
          })}
        </div>

        {loading && languages.length === 0 ? (
          <div className="rounded-2xl bg-[#222226] border border-white/10 p-4 text-center text-xs text-white/60">
            Loading languages from Supabase...
          </div>
        ) : languages.length === 0 ? (
          <div className="rounded-2xl bg-[#222226] border border-white/10 p-4 text-center text-xs text-white/60">
            No languages found in Supabase table <code className="text-white">languages</code>.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {languages.map((lang, index) => {
              const offset = index - selectedIndex;
              const isSelected = lang.id === selectedLanguage;
              const rotateDeg = offset * -6.5;
              const translateX = Math.abs(offset) * -10 + (isSelected ? 10 : 0);
              const opacity = Math.abs(offset) >= 2 ? 0.55 : Math.abs(offset) === 1 ? 0.92 : 1;
              const scale = isSelected ? 1.03 : Math.abs(offset) === 1 ? 0.97 : 0.9;

              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => onSelectLanguage(lang.id)}
                  style={{
                    background: lang.gradient,
                    color: lang.text_color,
                    transform: `translateX(${translateX}px) rotate(${rotateDeg}deg) scale(${scale})`,
                    opacity,
                  }}
                  className={`w-full h-[52px] rounded-full px-5 flex items-center justify-between transition-all duration-300 ease-out cursor-pointer ${
                    isSelected
                      ? "shadow-[0_12px_28px_-8px_rgba(245,199,79,0.5)] ring-2 ring-white/80"
                      : "hover:opacity-100 hover:scale-[0.99]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-[15px] tracking-tight">{lang.name}</span>
                    <span className="text-[11px] font-medium opacity-70">{lang.native_name}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-black/10 shrink-0">
                    <CountryFlag id={lang.id} className="w-7 h-7" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Continue CTA */}
      <div className="mt-auto flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onContinue}
          className="flex-1 max-w-[215px] h-12 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] active:scale-[0.98] text-white font-semibold text-sm shadow-[0_10px_22px_-8px_rgba(238,91,71,0.7)] transition-all cursor-pointer"
        >
          Continue
        </button>
        <button
          type="button"
          onClick={onContinue}
          aria-label="Start learning"
          className="w-12 h-12 rounded-full bg-[#2A2A2E] hover:bg-[#EE5B47] text-white/80 hover:text-white flex items-center justify-center border border-white/10 transition-all active:scale-95 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
