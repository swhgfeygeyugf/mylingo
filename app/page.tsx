"use client";

import React, { useState } from "react";
import type { ScreenId } from "./data/mylingoData";
import { useSupabaseWords } from "./lib/useSupabaseWords";
import { CountryFlag } from "./components/Illustrations";
import { PhoneFrame } from "./components/PhoneFrame";
import { AuthScreen } from "./components/AuthScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { LanguageScreen } from "./components/LanguageScreen";
import { HomeScreen } from "./components/HomeScreen";
import { StatsScreen } from "./components/StatsScreen";
import { WordsScreen } from "./components/WordsScreen";

const SCREEN_TABS: { id: ScreenId; label: string }[] = [
  { id: "home", label: "Lessons" },
  { id: "words", label: "Words" },
  { id: "onboarding", label: "Welcome" },
  { id: "language", label: "Language" },
  { id: "stats", label: "Performance" },
];

export default function Home() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>("home");

  const {
    configured,
    authLoading,
    user,
    languages,
    categories,
    lessons,
    words,
    performancePoints,
    selectedLanguage,
    gems,
    streak,
    completedLessons,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    refreshAll,
    addWord,
    removeWord,
    addCategory,
    removeCategory,
    selectLanguage,
    earnGems,
    completeLesson,
  } = useSupabaseWords();

  const currentLang = languages.find((l) => l.id === selectedLanguage);
  const isAuthenticated = Boolean(user);
  const userEmail = user?.email ?? "Player";

  return (
    <main className="min-h-screen w-full bg-[#B5C3B8] text-[#18181A] flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-14 px-4 py-6 sm:py-10">
      {/* Left Coral Showcase Frame with Interactive Mobile Phone */}
      <div className="relative rounded-[44px] bg-[#EF5B47] p-5 sm:p-8 shadow-[0_30px_70px_-20px_rgba(239,91,71,0.55)] flex items-center justify-center">
        <PhoneFrame isLightStatus={isAuthenticated && activeScreen === "onboarding"}>
          {authLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-[#18181A] text-white px-6 text-center">
              <div className="w-9 h-9 rounded-full border-2 border-[#EE5B47] border-t-transparent animate-spin" />
              <p className="mt-3 text-xs font-semibold text-white/70">
                Checking session...
              </p>
            </div>
          ) : !isAuthenticated ? (
            <AuthScreen
              configured={configured}
              onSignIn={signIn}
              onSignUp={signUp}
            />
          ) : (
            <>
              {activeScreen === "onboarding" && (
                <OnboardingScreen
                  onGetStarted={() => setActiveScreen("language")}
                  onSkip={() => setActiveScreen("home")}
                />
              )}
              {activeScreen === "language" && (
                <LanguageScreen
                  languages={languages}
                  loading={loading}
                  selectedLanguage={selectedLanguage}
                  onSelectLanguage={selectLanguage}
                  onBack={() => setActiveScreen("onboarding")}
                  onContinue={() => setActiveScreen("home")}
                />
              )}
              {activeScreen === "home" && (
                <HomeScreen
                  userEmail={userEmail}
                  languages={languages}
                  categories={categories}
                  lessons={lessons}
                  selectedLanguage={selectedLanguage}
                  gems={gems}
                  streak={streak}
                  completedLessons={completedLessons}
                  configured={configured}
                  words={words}
                  loading={loading}
                  error={error}
                  onCompleteLesson={completeLesson}
                  onEarnGems={earnGems}
                  onSignOut={signOut}
                  onNavigate={setActiveScreen}
                />
              )}
              {activeScreen === "words" && (
                <WordsScreen
                  configured={configured}
                  languages={languages}
                  categories={categories}
                  words={words}
                  selectedLanguage={selectedLanguage}
                  loading={loading}
                  error={error}
                  gems={gems}
                  onRefresh={refreshAll}
                  onAddWord={addWord}
                  onDeleteWord={removeWord}
                  onAddCategory={addCategory}
                  onDeleteCategory={removeCategory}
                  onEarnGems={earnGems}
                  onNavigate={setActiveScreen}
                />
              )}
              {activeScreen === "stats" && (
                <StatsScreen
                  userEmail={userEmail}
                  languages={languages}
                  wordsCount={words.length}
                  performancePoints={performancePoints}
                  selectedLanguage={selectedLanguage}
                  gems={gems}
                  streak={streak}
                  onNavigate={setActiveScreen}
                />
              )}
            </>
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
            Interactive app powered by Supabase Auth & Database: sign in to unlock lessons, categories, word quiz, and synced progress.
          </p>
        </div>

        {/* Screen Switcher Pills (unlocked after login) */}
        <div className="rounded-[26px] bg-white/60 backdrop-blur-md border border-white/70 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#4F5851]">
              Preview Screens
            </p>
            {!isAuthenticated && (
              <span className="text-[10.5px] font-bold text-[#EE5B47]">
                Sign in to unlock
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {SCREEN_TABS.map((tab) => {
              const isActive = isAuthenticated && activeScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  disabled={!isAuthenticated}
                  onClick={() => setActiveScreen(tab.id)}
                  className={`h-10 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#18181A] text-white shadow-md cursor-pointer"
                      : isAuthenticated
                      ? "bg-white/80 text-[#18181A] hover:bg-white cursor-pointer"
                      : "bg-white/45 text-[#18181A]/40 cursor-not-allowed"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Auth Status / Active Language Card */}
        {isAuthenticated ? (
          <div className="rounded-[26px] bg-[#18181A] text-white p-4 shadow-lg flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <CountryFlag id={selectedLanguage} className="w-9 h-9 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                    Signed in • {currentLang?.name ?? selectedLanguage}
                  </p>
                  <p className="text-sm font-bold truncate">{userEmail}</p>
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
            <button
              type="button"
              onClick={() => void signOut()}
              className="w-full h-9 rounded-full bg-white/10 hover:bg-white/15 text-xs font-bold text-white/85 transition-colors cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div className="rounded-[26px] bg-[#18181A] text-white p-4 shadow-lg">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#EE5B47]">
              Access Restricted
            </p>
            <p className="mt-1 text-sm font-bold">
              Войдите или зарегистрируйтесь на экране телефона слева
            </p>
          </div>
        )}
      </aside>
    </main>
  );
}
