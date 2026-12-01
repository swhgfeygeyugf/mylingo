"use client";

import React from "react";
import { OnboardingIllustration } from "./Illustrations";

interface OnboardingScreenProps {
  onGetStarted: () => void;
  onSkip: () => void;
}

export function OnboardingScreen({ onGetStarted, onSkip }: OnboardingScreenProps) {
  return (
    <div className="flex flex-col h-full bg-[#DCE2DC] text-[#18181A] px-5 pt-4 pb-7 select-none">
      {/* Top progress indicator & Skip */}
      <div className="flex flex-col gap-2 mb-4">
        <div className="w-full h-[3px] bg-[#C1C9C1] rounded-full overflow-hidden">
          <div className="h-full w-[26%] bg-[#EE5B47] rounded-full relative">
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#EE5B47]" />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onSkip}
            className="text-xs font-semibold text-[#5B635C] hover:text-[#18181A] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>

      {/* Illustration Card with coral edge glow */}
      <div className="relative flex-1 min-h-[250px] max-h-[325px] rounded-[28px] bg-[#D5DDD6] border-[1.5px] border-[#D87664]/70 shadow-[0_14px_30px_-14px_rgba(238,91,71,0.45)] flex items-center justify-center p-3 overflow-hidden">
        <div className="w-full h-full max-w-[270px] max-h-[255px]">
          <OnboardingIllustration />
        </div>
      </div>

      {/* Headline & Copy */}
      <div className="mt-6 mb-5">
        <h1 className="text-[30px] leading-[1.08] font-extrabold tracking-tight text-[#161719]">
          <span className="inline-flex items-center gap-2 flex-wrap">
            <span>Speak</span>
            <span className="inline-flex items-center gap-1.5 bg-[#EE5B47] text-white text-[13px] font-bold px-3 py-1 rounded-full -rotate-6 shadow-sm translate-y-[-2px]">
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M8 1L10 6L15 8L10 10L8 15L6 10L1 8L6 6L8 1Z" />
              </svg>
              Ai Learn
            </span>
          </span>
          <br />
          <span>with Confidence</span>
        </h1>
        <p className="mt-3 text-[12.5px] leading-[1.45] text-[#525A53] font-medium max-w-[295px]">
          Express your thoughts clearly, trust your voice, and communicate your ideas with clarity, strength, and self-belief.
        </p>
      </div>

      {/* Bottom CTA */}
      <div className="mt-auto flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onGetStarted}
          className="flex-1 max-w-[215px] h-12 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] active:scale-[0.98] text-white font-semibold text-sm shadow-[0_10px_22px_-8px_rgba(238,91,71,0.75)] transition-all cursor-pointer"
        >
          Get Started
        </button>
        <button
          type="button"
          onClick={onGetStarted}
          aria-label="Continue to language selection"
          className="w-12 h-12 rounded-full bg-[#EE5B47]/20 hover:bg-[#EE5B47] text-[#EE5B47] hover:text-white flex items-center justify-center border border-[#EE5B47]/40 transition-all active:scale-95 cursor-pointer"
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
