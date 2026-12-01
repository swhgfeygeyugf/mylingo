"use client";

import React from "react";

interface PhoneFrameProps {
  isLightStatus?: boolean;
  children: React.ReactNode;
}

export function PhoneFrame({ isLightStatus = false, children }: PhoneFrameProps) {
  return (
    <div className="relative w-full max-w-[360px] h-[720px] sm:h-[740px] rounded-[46px] bg-[#0B0B0C] p-[11px] shadow-[0_32px_70px_-18px_rgba(18,20,19,0.55)] ring-1 ring-black/40 flex flex-col">
      {/* Inner Screen */}
      <div
        className={`relative flex-1 rounded-[36px] overflow-hidden flex flex-col ${
          isLightStatus ? "bg-[#DCE2DC]" : "bg-[#18181A]"
        }`}
      >
        {/* Top Status Bar & Notch */}
        <div
          className={`h-9 px-6 pt-2 flex items-center justify-between text-[11px] font-bold shrink-0 z-20 ${
            isLightStatus ? "text-[#18181A]" : "text-white"
          }`}
        >
          <span>9:30</span>
          {/* Dynamic Island / Speaker */}
          <div className="w-20 h-4 rounded-full bg-black/90" aria-hidden="true" />
          {/* Signal / Wifi / Battery */}
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 fill-current">
              <rect x="0" y="7" width="2.5" height="4" rx="0.6" />
              <rect x="4" y="5" width="2.5" height="6" rx="0.6" />
              <rect x="8" y="3" width="2.5" height="8" rx="0.6" />
              <rect x="12" y="1" width="2.5" height="10" rx="0.6" />
            </svg>
            <svg viewBox="0 0 16 12" className="w-3.5 h-2.5 fill-current">
              <path d="M8 9.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm-3.6-2a5.2 5.2 0 0 1 7.2 0l-1.2 1.2a3.5 3.5 0 0 0-4.8 0L4.4 7.8Zm-2.8-2.8a9.2 9.2 0 0 1 12.8 0l-1.2 1.2a7.5 7.5 0 0 0-10.4 0L1.6 5Z" />
            </svg>
            <div className="w-5 h-2.5 rounded-[3px] border border-current p-[1.5px] flex items-center">
              <div className="w-full h-full rounded-[1px] bg-current" />
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 min-h-0 flex flex-col">{children}</div>

        {/* Home Indicator */}
        <div
          className={`h-4 flex items-center justify-center shrink-0 ${
            isLightStatus ? "bg-[#DCE2DC]" : "bg-[#18181A]"
          }`}
        >
          <span
            className={`w-28 h-1 rounded-full ${
              isLightStatus ? "bg-black/20" : "bg-white/25"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
