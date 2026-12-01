"use client";

import React, { useState } from "react";
import { LANGUAGES, type LanguageId, type ScreenId } from "./data/mylingoData";
import { CountryFlag } from "./components/Illustrations";
import { PhoneFrame } from "./components/PhoneFrame";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { LanguageScreen } from "./components/LanguageScreen";
import { HomeScreen } from "./components/HomeScreen";
import { StatsScreen } from "./components/StatsScreen";

const SCREEN_TABS: { id: ScreenId; label: string }[] = [
  { id: "home", label: "Lessons" },
  { id: "onboarding", label: "Welcome" },
  { id: "language", label: "Language" },
  { id: "stats", label: "Performance" },
];

export default function Home() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>("home");
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId>("italian");
  const [gems, setGems] = useState(1280);
  const [streak] = useState(123);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const currentLang = LANGUAGES.find((l) => l.id === selectedLanguage) ?? LANGUAGES[2];

  const handleCompleteLesson = (lessonId: string) => {
    setGems((prev) => prev + 20);
    setCompletedLessons((prev) => (prev.includes(lessonId) ? prev : [...prev, lessonId]));
  };

  return (
    <main className="min-h-screen w-full bg-[#B5C3B8] text-[#18181A] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 px-4 py-6 sm:py-10">
      {/* Left Coral Showcase Frame with Interactive Mobile Phone */}
      <div className="relative rounded-[44px] bg-[#EF5B47] p-5 sm:p-8 shadow-[0_30px_70px_-20px_rgba(239,91,71,0.55)] flex items-center justify-center">
        <PhoneFrame isLightStatus={activeScreen === "onboarding"}>
          {activeScreen === "onboarding" && (
            <OnboardingScreen
              onGetStarted={() => setActiveScreen("language")}
              onSkip={() => setActiveScreen("home")}
            />
          )}
          {activeScreen === "language" && (
            <LanguageScreen
              selectedLanguage={selectedLanguage}
              onSelectLanguage={setSelectedLanguage}
              onBack={() => setActiveScreen("onboarding")}
              onContinue={() => setActiveScreen("home")}
            />
          )}
          {activeScreen === "home" && (
            <HomeScreen
              selectedLanguage={selectedLanguage}
              gems={gems}
              streak={streak}
              completedLessons={completedLessons}
              onCompleteLesson={handleCompleteLesson}
              onNavigate={setActiveScreen}
            />
          )}
          {activeScreen === "stats" && (
            <StatsScreen
              selectedLanguage={selectedLanguage}
              gems={gems}
              streak={streak}
              onNavigate={setActiveScreen}
            />
          )}
        </PhoneFrame>
      </div>

      {/* Right Studio Controls & Screen Switcher */}
      <aside className="w-full max-w-[380px] flex flex-col gap-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181A] text-white text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#EE5B47]" />
            MYLINGO UI
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#161719] leading-[1.08]">
            Speak{" "}
            <span className="inline-block bg-[#EE5B47] text-white px-3 py-0.5 rounded-full -rotate-2 text-2xl sm:text-3xl align-middle">
              Ai Learn
            </span>{" "}
            with Confidence
          </h1>
          <p className="mt-3 text-sm text-[#353D37] leading-relaxed font-medium">
            Interactive prototype with all four screens from your reference: stacked line-art lesson cards, curved language dial, onboarding flow, and performance chart.
          </p>
        </div>

        {/* Screen Switcher Pills */}
        <div className="rounded-[26px] bg-white/60 backdrop-blur-md border border-white/70 p-4 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#4F5851] mb-2.5">
            Preview Screens
          </p>
          <div className="grid grid-cols-2 gap-2">
            {SCREEN_TABS.map((tab) => {
              const isActive = activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveScreen(tab.id)}
                  className={`h-10 rounded-full text-xs font-bold transition-all cursor-pointer ${isActive
                      ? "bg-[#18181A] text-white shadow-md"
                      : "bg-white/80 text-[#18181A] hover:bg-white"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Language & Interactive Hint */}
        <div className="rounded-[26px] bg-[#18181A] text-white p-4 shadow-lg flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <CountryFlag id={selectedLanguage} className="w-9 h-9 shrink-0" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                Active Language
              </p>
              <p className="text-sm font-bold">
                {currentLang.name} <span className="text-white/55 font-normal">• {currentLang.greeting}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveScreen("language")}
            className="px-3.5 h-9 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] text-xs font-bold text-white transition-colors cursor-pointer shrink-0"
          >
            Switch
          </button>
        </div>
      </aside>
    </main>
  );
}
