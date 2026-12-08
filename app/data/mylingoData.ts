export type {
  CategoryRow,
  ChartTab,
  LanguageId,
  LanguageRow,
  LessonRow,
  PerformancePointRow,
  ScreenId,
  UserProgressRow,
  WordRow,
} from "../lib/supabase";

export interface ChartTabMeta {
  tab: "theory" | "practice" | "lexicon";
  label: string;
  dotColor: string;
  score: string;
  delta: string;
  summary: string;
}

export const CHART_META: Record<"theory" | "practice" | "lexicon", ChartTabMeta> = {
  theory: {
    tab: "theory",
    label: "Theory",
    dotColor: "#18181A",
    score: "92%",
    delta: "+14% this week",
    summary: "Grammar rules & sentence structures mastered",
  },
  practice: {
    tab: "practice",
    label: "Practice",
    dotColor: "#EE5B47",
    score: "48 min",
    delta: "+12 min daily avg",
    summary: "Speaking drills & AI conversation sessions",
  },
  lexicon: {
    tab: "lexicon",
    label: "Lexicon",
    dotColor: "#F5C74F",
    score: "Words",
    delta: "Live Supabase",
    summary: "Active vocabulary stored in Supabase",
  },
};
