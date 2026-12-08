import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type ScreenId = "onboarding" | "language" | "home" | "words" | "stats";

export type LanguageId = "spanish" | "french" | "italian" | "chinese" | "korean" | string;

export type ChartTab = "theory" | "practice" | "lexicon";

export interface LanguageRow {
  id: LanguageId;
  name: string;
  native_name: string;
  gradient: string;
  text_color: string;
  greeting: string;
  sort_order: number;
}

export interface CategoryRow {
  id: number;
  slug: string;
  title: string;
  description: string;
  color: string;
  sort_order: number;
  created_at: string;
}

export interface NewCategoryInput {
  title: string;
  description?: string;
  color?: string;
}

export interface LessonRow {
  id: string;
  category_id: number | null;
  title: string;
  subtitle: string;
  bg_color: string;
  rotation: string;
  z_index: number;
  level_tag: string;
  duration: string;
  sort_order: number;
}

export interface WordRow {
  id: number;
  word: string;
  option_1: string;
  option_2: string;
  option_3: string;
  option_4: string;
  correct_answer: string;
  created_at: string;
  category_id: number | null;
  language_id: LanguageId | null;
}

export interface NewWordInput {
  word: string;
  option_1: string;
  option_2: string;
  option_3: string;
  option_4: string;
  correct_answer: string;
  category_id?: number | null;
  language_id?: LanguageId | null;
}

export interface UserProgressRow {
  id: number;
  user_key: string;
  selected_language: LanguageId;
  gems: number;
  streak: number;
  completed_lessons: string[];
  updated_at: string;
}

export interface PerformancePointRow {
  id: number;
  tab: ChartTab;
  day: string;
  value: number;
  sort_order: number;
}

let cachedClient: SupabaseClient | null = null;

/**
 * Returns the configured Supabase URL and anon/publishable key when both are set.
 */
function getSupabaseConfig(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!url || !key) {
    return null;
  }

  return { url, key };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}

/**
 * Lazily creates a browser-safe Supabase client, or returns null until env vars are configured.
 */
export function getSupabaseClient(): SupabaseClient | null {
  if (cachedClient) {
    return cachedClient;
  }

  const config = getSupabaseConfig();
  if (!config) {
    return null;
  }

  cachedClient = createClient(config.url, config.key);
  return cachedClient;
}
