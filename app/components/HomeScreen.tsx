"use client";

import React, { useState } from "react";
import {
  LANGUAGES,
  LESSONS,
  type LanguageId,
  type LessonCardData,
  type ScreenId,
} from "../data/mylingoData";
import { CountryFlag, LessonLineArt } from "./Illustrations";
import { BottomNav } from "./BottomNav";

interface HomeScreenProps {
  selectedLanguage: LanguageId;
  gems: number;
  streak: number;
  completedLessons: string[];
  onCompleteLesson: (lessonId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function HomeScreen({
  selectedLanguage,
  gems,
  streak,
  completedLessons,
  onCompleteLesson,
  onNavigate,
}: HomeScreenProps) {
  const [activeLesson, setActiveLesson] = useState<LessonCardData | null>(null);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const currentLang = LANGUAGES.find((l) => l.id === selectedLanguage) ?? LANGUAGES[2];

  const handleOpenLesson = (lesson: LessonCardData) => {
    setActiveLesson(lesson);
    setPhraseIndex(0);
  };

  const activePhrases = activeLesson ? activeLesson.phrasesByLanguage[selectedLanguage] : [];
  const currentPhrase = activePhrases[phraseIndex];

  return (
    <div className="flex flex-col h-full bg-[#18181A] text-white relative overflow-hidden select-none">
      {/* Top User Profile Header */}
      <header className="px-5 pt-4 pb-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="w-11 h-11 rounded-full bg-[#F7A3AF] flex items-center justify-center overflow-hidden ring-2 ring-white/15 shrink-0">
            <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
              <circle cx="20" cy="15" r="7" fill="#F9D2B9" />
              <path d="M12 15 C12 9 16 6 20 6 C24 6 28 9 28 15 C26 12 23 11 20 11 C17 11 14 12 12 15 Z" fill="#3B231D" />
              <path d="M9 36 C9 27 14 23 20 23 C26 23 31 27 31 36 Z" fill="#EE5B47" />
            </svg>
          </div>
          <div>
            <p className="text-[14px] font-semibold tracking-tight text-white">Hanna Parker</p>
            <div className="flex items-center gap-2.5 mt-0.5 text-[11.5px] font-semibold text-white/85">
              <button
                type="button"
                onClick={() => onNavigate("language")}
                title="Change language"
                className="inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
              >
                <CountryFlag id={selectedLanguage} className="w-3.5 h-3.5" />
                <span>3</span>
              </button>
              <span className="inline-flex items-center gap-1">
                <span aria-hidden="true">🔥</span>
                <span>{streak}</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <span aria-hidden="true">💎</span>
                <span>{gems}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="More options"
            className="w-10 h-10 rounded-full bg-white text-[#18181A] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
              <circle cx="6" cy="12" r="1.75" />
              <circle cx="12" cy="12" r="1.75" />
              <circle cx="18" cy="12" r="1.75" />
            </svg>
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-12 w-44 rounded-2xl bg-[#252529] border border-white/10 shadow-2xl p-1.5 z-50 text-xs font-medium">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate("language");
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 flex items-center justify-between cursor-pointer"
              >
                <span>Language: {currentLang.name}</span>
                <CountryFlag id={selectedLanguage} className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate("stats");
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 cursor-pointer"
              >
                View Performance Chart
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onNavigate("onboarding");
                }}
                className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 cursor-pointer"
              >
                Replay Welcome Screen
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Stacked Tilted Lesson Cards */}
      <div className="flex-1 overflow-y-auto px-4 pt-2 pb-4 no-scrollbar">
        <div className="flex flex-col">
          {LESSONS.map((lesson, idx) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const subtitle =
              lesson.id === "hello"
                ? `Greetings and introductions in ${currentLang.name}`
                : lesson.subtitle;

            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => handleOpenLesson(lesson)}
                style={{
                  backgroundColor: lesson.bgColor,
                  zIndex: lesson.zIndex,
                }}
                className={`group relative w-full text-left rounded-[26px] p-2.5 flex items-center gap-3.5 shadow-[0_-4px_18px_rgba(0,0,0,0.28)] transition-all duration-300 ease-out cursor-pointer ${
                  lesson.rotation
                } ${
                  idx > 0 ? "-mt-3.5" : ""
                } hover:rotate-0 hover:-translate-y-1.5 hover:z-50 active:scale-[0.98]`}
              >
                {/* Crisp White Line-Art Illustration Box */}
                <div className="w-[116px] h-[112px] shrink-0 rounded-[20px] bg-white p-2 flex items-center justify-center shadow-inner overflow-hidden">
                  <div className="w-full h-full transition-transform duration-300 group-hover:scale-105">
                    <LessonLineArt id={lesson.id} />
                  </div>
                </div>

                {/* Right Text Block */}
                <div className="flex-1 pr-2 py-1 text-[#18181A]">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-black/55">
                      {lesson.levelTag}
                    </span>
                    {isCompleted && (
                      <span className="text-[10px] font-bold bg-black/15 text-[#18181A] px-2 py-0.5 rounded-full">
                        Done ✓
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 text-[19px] leading-[1.12] font-extrabold tracking-tight text-[#161618]">
                    {lesson.title}
                  </h2>
                  <p className="mt-1.5 text-[11px] leading-[1.35] font-medium text-[#18181A]/75 line-clamp-2">
                    {subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Dock */}
      <BottomNav activeScreen="home" onNavigate={onNavigate} />

      {/* Interactive Lesson Practice Sheet */}
      {activeLesson && currentPhrase && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end p-3">
          <div className="w-full rounded-[28px] bg-[#222226] border border-white/10 p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: activeLesson.bgColor }}
                />
                <span className="text-xs font-bold uppercase tracking-wider text-white/60">
                  {activeLesson.title} • {currentLang.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveLesson(null)}
                aria-label="Close lesson"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-[#18181A] border border-white/[0.07] p-4">
              <p className="text-[11px] font-semibold text-[#EE5B47] uppercase tracking-wider">
                Phrase {phraseIndex + 1} of {activePhrases.length}
              </p>
              <p className="mt-2 text-xl font-bold tracking-tight text-white">
                {currentPhrase.target}
              </p>
              <p className="mt-1 text-xs font-mono text-white/55">
                /{currentPhrase.pronunciation}/
              </p>
              <div className="mt-3 pt-3 border-t border-white/10 text-sm text-white/85">
                {currentPhrase.english}
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setPhraseIndex((prev) => Math.max(0, prev - 1))}
                disabled={phraseIndex === 0}
                className="px-4 h-10 rounded-full bg-white/10 text-xs font-semibold disabled:opacity-35 hover:bg-white/15 cursor-pointer disabled:cursor-default"
              >
                Prev
              </button>

              {phraseIndex < activePhrases.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setPhraseIndex((prev) => prev + 1)}
                  className="flex-1 h-10 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] text-white text-xs font-bold cursor-pointer"
                >
                  Next Phrase →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    onCompleteLesson(activeLesson.id);
                    setActiveLesson(null);
                  }}
                  className="flex-1 h-10 rounded-full bg-[#D5EE8C] hover:bg-[#c7e672] text-[#18181A] text-xs font-bold cursor-pointer"
                >
                  Complete Lesson (+20 💎)
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
