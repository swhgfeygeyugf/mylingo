"use client";

import React from "react";
import type { WordRow } from "../lib/supabase";

const OPTION_KEYS = ["option_1", "option_2", "option_3", "option_4"] as const;

interface WordQuizCardProps {
  item: WordRow;
  index: number;
  total: number;
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
  accentColor?: string;
  compact?: boolean;
}

/**
 * Reusable 4-option translation quiz card backed by a Supabase `words` row.
 */
export function WordQuizCard({
  item,
  index,
  total,
  selectedOption,
  onSelectOption,
  accentColor = "#EE5B47",
  compact = false,
}: WordQuizCardProps) {
  const isAnswered = selectedOption !== null;

  return (
    <div className="flex flex-col gap-2.5">
      <div
        style={{ backgroundColor: accentColor }}
        className={`rounded-[22px] text-[#18181A] shadow-md ${compact ? "p-3.5" : "p-4"}`}
      >
        <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-wider opacity-75">
          <span>Supabase • Word</span>
          <span>
            {index + 1} / {total}
          </span>
        </div>
        <p className={`mt-2 font-extrabold tracking-tight break-words ${compact ? "text-xl" : "text-2xl"}`}>
          {item.word}
        </p>
        <p className="mt-0.5 text-[11px] font-semibold opacity-75">
          Select the correct translation (+10 💎)
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {OPTION_KEYS.map((key, idx) => {
          const optionValue = item[key];
          const isSelected = selectedOption === optionValue;
          const isCorrect = optionValue === item.correct_answer;

          let buttonStyle =
            "bg-[#242429] border-white/10 text-white hover:bg-[#2D2D33]";
          if (isAnswered) {
            if (isCorrect) {
              buttonStyle =
                "bg-[#D5EE8C] border-[#D5EE8C] text-[#18181A] font-bold";
            } else if (isSelected) {
              buttonStyle =
                "bg-[#EE5B47] border-[#EE5B47] text-white font-bold";
            } else {
              buttonStyle = "bg-[#202024] border-white/5 text-white/45";
            }
          }

          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectOption(optionValue)}
              disabled={isAnswered}
              className={`w-full rounded-2xl border px-3.5 ${
                compact ? "py-2.5" : "py-3"
              } text-left text-xs font-semibold transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${buttonStyle}`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px] font-bold shrink-0">
                  {idx + 1}
                </span>
                <span className="break-words">{optionValue}</span>
              </span>
              {isAnswered && isCorrect && <span>✓</span>}
              {isAnswered && isSelected && !isCorrect && <span>✕</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
