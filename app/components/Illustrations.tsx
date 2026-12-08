import React from "react";

export function CountryFlag({ id, className = "w-7 h-7" }: { id: string; className?: string }) {
  switch (id) {
    case "french":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <clipPath id="flag-fr">
            <circle cx="18" cy="18" r="17" />
          </clipPath>
          <g clipPath="url(#flag-fr)">
            <rect x="0" y="0" width="12" height="36" fill="#1D4ED8" />
            <rect x="12" y="0" width="12" height="36" fill="#FFFFFF" />
            <rect x="24" y="0" width="12" height="36" fill="#EF4444" />
          </g>
          <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      );
    case "italian":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <clipPath id="flag-it">
            <circle cx="18" cy="18" r="17" />
          </clipPath>
          <g clipPath="url(#flag-it)">
            <rect x="0" y="0" width="12" height="36" fill="#16A34A" />
            <rect x="12" y="0" width="12" height="36" fill="#FFFFFF" />
            <rect x="24" y="0" width="12" height="36" fill="#DC2626" />
          </g>
          <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        </svg>
      );
    case "spanish":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <clipPath id="flag-es">
            <circle cx="18" cy="18" r="17" />
          </clipPath>
          <g clipPath="url(#flag-es)">
            <rect x="0" y="0" width="36" height="9" fill="#DC2626" />
            <rect x="0" y="9" width="36" height="18" fill="#FACC15" />
            <rect x="0" y="27" width="36" height="9" fill="#DC2626" />
            <circle cx="13" cy="18" r="3.5" fill="#B91C1C" opacity="0.8" />
          </g>
          <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      );
    case "chinese":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <clipPath id="flag-cn">
            <circle cx="18" cy="18" r="17" />
          </clipPath>
          <g clipPath="url(#flag-cn)">
            <rect x="0" y="0" width="36" height="36" fill="#DE2910" />
            <polygon points="10,7 11.4,11.2 15.8,11.2 12.2,13.8 13.6,18 10,15.4 6.4,18 7.8,13.8 4.2,11.2 8.6,11.2" fill="#FFDE00" />
            <circle cx="18" cy="8" r="1.2" fill="#FFDE00" />
            <circle cx="20.5" cy="11.5" r="1.2" fill="#FFDE00" />
            <circle cx="20.5" cy="15.5" r="1.2" fill="#FFDE00" />
            <circle cx="17.8" cy="18.5" r="1.2" fill="#FFDE00" />
          </g>
          <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      );
    case "korean":
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <clipPath id="flag-kr">
            <circle cx="18" cy="18" r="17" />
          </clipPath>
          <g clipPath="url(#flag-kr)">
            <rect x="0" y="0" width="36" height="36" fill="#FFFFFF" />
            <circle cx="18" cy="18" r="6.5" fill="#CD2E3A" />
            <path d="M11.5,18 A6.5,6.5 0 0,0 24.5,18 A3.25,3.25 0 0,1 18,18 A3.25,3.25 0 0,0 11.5,18 Z" fill="#0047A0" />
            <g stroke="#18181A" strokeWidth="1.6" strokeLinecap="round">
              <line x1="7" y1="9" x2="11" y2="6" />
              <line x1="8.5" y1="11" x2="12.5" y2="8" />
              <line x1="25" y1="6" x2="29" y2="9" />
              <line x1="23.5" y1="8" x2="27.5" y2="11" />
              <line x1="7" y1="27" x2="11" y2="30" />
              <line x1="25" y1="30" x2="29" y2="27" />
            </g>
          </g>
          <circle cx="18" cy="18" r="17" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <circle cx="18" cy="18" r="16.5" fill="#2A2A2F" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" />
          <ellipse cx="18" cy="18" rx="7" ry="16.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.3" />
          <line x1="2" y1="18" x2="34" y2="18" stroke="rgba(255,255,255,0.45)" strokeWidth="1.3" />
        </svg>
      );
  }
}

export function LessonLineArt({ id }: { id: string }) {
  switch (id) {
    case "hello":
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke="#18181A" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          {/* Top-left arm & hand reaching down */}
          <path d="M8 16 L38 42 L48 36 C56 32 67 35 73 42 L84 54 C87 57 85 62 80 62 L68 54" />
          {/* Fingers */}
          <path d="M48 48 L64 64 C67 67 63 72 59 69 L45 56" />
          <path d="M43 55 L57 69 C60 72 56 77 52 74 L40 62" />
          <path d="M39 62 L50 73 C53 76 49 81 45 78 L36 69" />
          {/* Bottom-right hand clasping */}
          <path d="M112 96 L80 68 L74 74 C67 80 56 83 47 78" />
          <path d="M72 42 C78 39 87 40 94 46 L112 64" />
          <path d="M36 44 C30 50 30 60 36 67" />
          {/* Accent cuff lines */}
          <path d="M14 26 L31 41" opacity="0.55" />
          <path d="M88 64 L106 80" opacity="0.55" />
        </svg>
      );
    case "sport":
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke="#18181A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {/* Tennis racket angled */}
          <g transform="rotate(14 64 56)">
            <ellipse cx="64" cy="40" rx="22" ry="28" />
            <ellipse cx="64" cy="40" rx="18" ry="23" strokeWidth="1.1" />
            {/* Strings */}
            <path d="M52 21 V59 M58 17 V63 M64 17 V63 M70 17 V63 M76 21 V59" strokeWidth="0.9" opacity="0.7" />
            <path d="M47 28 H81 M46 35 H82 M46 42 H82 M47 49 H81 M50 56 H78" strokeWidth="0.9" opacity="0.7" />
            {/* Throat & handle */}
            <path d="M55 64 L61 81 H67 L73 64" />
            <rect x="60.5" y="81" width="7" height="26" rx="2.5" />
            <path d="M60.5 87 L67.5 89 M60.5 93 L67.5 95 M60.5 99 L67.5 101" strokeWidth="1.1" />
          </g>
          {/* Tennis ball & motion burst */}
          <circle cx="30" cy="64" r="10.5" fill="#FFFFFF" />
          <path d="M23 56 C27 61 27 67 23 72" strokeWidth="1.2" />
          <path d="M37 56 C33 61 33 67 37 72" strokeWidth="1.2" />
          <path d="M14 53 L21 56 M10 64 L17 64 M14 75 L21 72" strokeWidth="1.3" />
          <path d="M88 76 C94 82 96 90 92 98" strokeDasharray="3 3" strokeWidth="1.2" />
        </svg>
      );
    case "food":
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke="#18181A" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
          {/* Top-left donut */}
          <circle cx="34" cy="36" r="21" fill="#FFFFFF" />
          <circle cx="34" cy="36" r="6.5" />
          <path d="M15 34 C20 38 24 31 28 34 M40 31 C45 35 50 30 54 34" strokeWidth="1.1" />
          <path d="M24 23 L27 25 M41 22 L43 25 M23 46 L26 44 M43 47 L46 45" strokeWidth="1.4" />
          {/* Top-right donut */}
          <circle cx="84" cy="40" r="20" fill="#FFFFFF" />
          <circle cx="84" cy="40" r="6" />
          <path d="M68 35 C74 30 78 33 83 30 M88 30 C93 33 97 31 101 36" strokeWidth="1.1" />
          <path d="M74 27 L77 29 M91 26 L93 29 M75 49 L78 51 M91 49 L94 47" strokeWidth="1.4" />
          {/* Bottom pastry / cinnamon roll */}
          <circle cx="58" cy="80" r="22" fill="#FFFFFF" />
          <path d="M58 80 C62 80 64 76 61 73 C57 69 50 72 49 78 C48 86 56 92 64 90 C73 88 77 77 73 68" strokeWidth="1.4" />
          <circle cx="24" cy="84" r="2.2" fill="#18181A" />
          <circle cx="96" cy="84" r="2.2" fill="#18181A" />
        </svg>
      );
    case "travel":
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke="#18181A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          {/* Suitcase handle */}
          <path d="M48 34 V24 C48 21 50 19 53 19 H67 C70 19 72 21 72 24 V34" />
          <path d="M44 34 H76" />
          {/* Suitcase body */}
          <rect x="24" y="34" width="72" height="58" rx="9" fill="#FFFFFF" />
          {/* Corner guards */}
          <path d="M24 46 C31 46 36 41 36 34" />
          <path d="M96 46 C89 46 84 41 84 34" />
          <path d="M24 80 C31 80 36 85 36 92" />
          <path d="M96 80 C89 80 84 85 84 92" />
          {/* Travel stickers */}
          <circle cx="46" cy="57" r="9" />
          <path d="M39 57 H53 M46 48 C49 52 49 62 46 66" strokeWidth="1.1" />
          <rect x="63" y="48" width="18" height="13" rx="2" transform="rotate(-10 72 54)" />
          <path d="M67 54 L76 52" strokeWidth="1.1" />
          <polygon points="58,70 61,76 67,77 62,81 63,87 58,84 53,87 54,81 49,77 55,76" strokeWidth="1.3" />
          {/* Bottom feet */}
          <path d="M36 92 V97 M84 92 V97" strokeWidth="2.2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" stroke="#18181A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <rect x="26" y="22" width="68" height="76" rx="10" fill="#FFFFFF" />
          <path d="M40 42 H80 M40 56 H76 M40 70 H64" />
          <circle cx="84" cy="80" r="10" fill="#FFFFFF" />
          <path d="M80 80 L83 83 L89 77" />
        </svg>
      );
  }
}

export function OnboardingIllustration() {
  return (
    <svg viewBox="0 0 280 260" className="w-full h-full" fill="none">
      {/* Soft clouds & thought backdrop */}
      <ellipse cx="140" cy="212" rx="98" ry="18" fill="#C4CEC5" opacity="0.6" />
      <path d="M56 122 C44 122 36 112 38 100 C40 90 48 84 58 86 C62 72 78 66 91 74 C98 62 116 62 124 74 C132 68 148 72 150 84" fill="#EAF0EB" stroke="#1F2421" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M168 90 C168 72 184 58 202 60 C216 52 236 62 238 80 C248 84 252 98 244 108 C238 116 226 118 216 114" fill="#F2F6F3" stroke="#1F2421" strokeWidth="1.8" strokeLinecap="round" />

      {/* Speech / idea bubble top-left */}
      <g transform="translate(52, 46)">
        <rect x="0" y="0" width="44" height="28" rx="14" fill="#FFFFFF" stroke="#1F2421" strokeWidth="1.8" />
        <path d="M16 28 L12 36 L24 28" fill="#FFFFFF" stroke="#1F2421" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="2.3" fill="#EE5B47" />
        <circle cx="22" cy="14" r="2.3" fill="#F5C74F" />
        <circle cx="30" cy="14" r="2.3" fill="#2B6CB0" />
      </g>

      {/* Books stack left */}
      <rect x="44" y="186" width="54" height="12" rx="3" fill="#EE5B47" stroke="#1F2421" strokeWidth="1.8" />
      <rect x="50" y="174" width="48" height="12" rx="3" fill="#F5C74F" stroke="#1F2421" strokeWidth="1.8" />
      {/* Pencil cup */}
      <rect x="58" y="150" width="20" height="24" rx="3" fill="#FFFFFF" stroke="#1F2421" strokeWidth="1.8" />
      <path d="M63 150 L60 134 L65 134 L67 150" fill="#EE5B47" stroke="#1F2421" strokeWidth="1.5" />
      <path d="M72 150 L75 132 L79 134 L75 150" fill="#6E9C85" stroke="#1F2421" strokeWidth="1.5" />

      {/* Books & coffee right */}
      <rect x="184" y="184" width="52" height="13" rx="3" fill="#9BB0A1" stroke="#1F2421" strokeWidth="1.8" />
      <rect x="188" y="172" width="46" height="12" rx="3" fill="#FFFFFF" stroke="#1F2421" strokeWidth="1.8" />
      {/* Floating coffee cup */}
      <g transform="translate(204, 134)">
        <rect x="0" y="6" width="22" height="20" rx="4" fill="#FFFFFF" stroke="#1F2421" strokeWidth="1.8" />
        <path d="M22 10 C28 10 28 20 22 20" stroke="#1F2421" strokeWidth="1.8" fill="none" />
        <path d="M7 2 C7 -2 10 -4 9 -7 M14 2 C14 -2 17 -4 16 -7" stroke="#EE5B47" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Central character */}
      {/* Sweater */}
      <path d="M96 206 C96 172 114 156 140 156 C166 156 184 172 184 206 Z" fill="#1F4E78" stroke="#1F2421" strokeWidth="2" />
      <path d="M126 158 L140 176 L154 158" fill="#EE5B47" stroke="#1F2421" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Neck */}
      <rect x="132" y="142" width="16" height="18" rx="6" fill="#F2B897" stroke="#1F2421" strokeWidth="1.8" />
      {/* Head */}
      <circle cx="140" cy="116" r="30" fill="#F6C4A6" stroke="#1F2421" strokeWidth="2" />
      {/* Hair */}
      <path d="M110 112 C108 90 124 72 146 74 C166 76 174 92 170 112 C164 100 152 96 138 98 C126 99 116 104 110 112 Z" fill="#231F20" stroke="#1F2421" strokeWidth="1.8" />
      <path d="M124 76 C128 66 144 64 152 74" fill="#231F20" stroke="#1F2421" strokeWidth="1.8" />
      {/* Glasses */}
      <circle cx="129" cy="116" r="8.5" fill="#FFFFFF" fillOpacity="0.35" stroke="#1F2421" strokeWidth="2" />
      <circle cx="151" cy="116" r="8.5" fill="#FFFFFF" fillOpacity="0.35" stroke="#1F2421" strokeWidth="2" />
      <line x1="137.5" y1="116" x2="142.5" y2="116" stroke="#1F2421" strokeWidth="2" />
      {/* Eyes & smile */}
      <circle cx="129" cy="116" r="2.1" fill="#1F2421" />
      <circle cx="151" cy="116" r="2.1" fill="#1F2421" />
      <path d="M134 129 C138 133 144 133 148 129" stroke="#1F2421" strokeWidth="1.8" strokeLinecap="round" />
      {/* Thinking hand */}
      <path d="M166 198 L172 152 L160 134" stroke="#F6C4A6" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M166 198 L172 152 L160 134" stroke="#1F2421" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      {/* Desk / foreground line */}
      <line x1="36" y1="206" x2="244" y2="206" stroke="#1F2421" strokeWidth="2" strokeLinecap="round" />
      {/* Floating sparkles */}
      <circle cx="94" cy="94" r="3" fill="#F5C74F" />
      <circle cx="192" cy="114" r="3.5" fill="#EE5B47" />
      <path d="M196 50 L199 56 L205 59 L199 62 L196 68 L193 62 L187 59 L193 56 Z" fill="#F5C74F" stroke="#1F2421" strokeWidth="1.2" />
    </svg>
  );
}
