"use client";

import type { User } from "@supabase/supabase-js";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  getSupabaseClient,
  isSupabaseConfigured,
  type CategoryRow,
  type LanguageId,
  type LanguageRow,
  type LessonRow,
  type NewCategoryInput,
  type NewWordInput,
  type PerformancePointRow,
  type WordRow,
} from "./supabase";
import {
  createCategory,
  createWord,
  deleteCategory,
  deleteWord,
  fetchAllSupabaseData,
  saveUserProgress,
} from "./wordsService";

export interface UseSupabaseMylingoResult {
  configured: boolean;
  authLoading: boolean;
  user: User | null;
  languages: LanguageRow[];
  categories: CategoryRow[];
  lessons: LessonRow[];
  words: WordRow[];
  performancePoints: PerformancePointRow[];
  selectedLanguage: LanguageId;
  gems: number;
  streak: number;
  completedLessons: string[];
  loading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<{ needsEmailConfirmation: boolean }>;
  signOut: () => Promise<void>;
  refreshAll: () => Promise<void>;
  addWord: (input: NewWordInput) => Promise<WordRow>;
  removeWord: (id: number) => Promise<void>;
  addCategory: (input: NewCategoryInput) => Promise<CategoryRow>;
  removeCategory: (id: number) => Promise<void>;
  selectLanguage: (id: LanguageId) => void;
  earnGems: (amount: number) => void;
  completeLesson: (lessonId: string) => void;
}

const DEFAULT_LANGUAGE: LanguageId = "italian";
const DEFAULT_GEMS = 1280;
const DEFAULT_STREAK = 123;

/**
 * Manages Supabase Auth session and syncs all MyLingo data once the user is signed in.
 */
export function useSupabaseWords(): UseSupabaseMylingoResult {
  const configured = isSupabaseConfigured();

  const [authLoading, setAuthLoading] = useState(configured);
  const [user, setUser] = useState<User | null>(null);

  const [languages, setLanguages] = useState<LanguageRow[]>([]);
  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [words, setWords] = useState<WordRow[]>([]);
  const [performancePoints, setPerformancePoints] = useState<PerformancePointRow[]>([]);

  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId>(DEFAULT_LANGUAGE);
  const [gems, setGems] = useState<number>(DEFAULT_GEMS);
  const [streak, setStreak] = useState<number>(DEFAULT_STREAK);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const gemsRef = useRef(gems);
  const completedRef = useRef(completedLessons);
  useEffect(() => {
    gemsRef.current = gems;
  }, [gems]);
  useEffect(() => {
    completedRef.current = completedLessons;
  }, [completedLessons]);

  const resetGameState = useCallback(() => {
    setLanguages([]);
    setCategories([]);
    setLessons([]);
    setWords([]);
    setPerformancePoints([]);
    setSelectedLanguage(DEFAULT_LANGUAGE);
    setGems(DEFAULT_GEMS);
    setStreak(DEFAULT_STREAK);
    setCompletedLessons([]);
    setError(null);
    setLoading(false);
  }, []);

  const applyBootstrap = useCallback(
    (data: Awaited<ReturnType<typeof fetchAllSupabaseData>>) => {
      setLanguages(data.languages);
      setCategories(data.categories);
      setLessons(data.lessons);
      setWords(data.words);
      setPerformancePoints(data.performancePoints);

      if (data.progress) {
        setSelectedLanguage(data.progress.selected_language);
        setGems(data.progress.gems);
        setStreak(data.progress.streak);
        setCompletedLessons(data.progress.completed_lessons ?? []);
      } else {
        setSelectedLanguage(DEFAULT_LANGUAGE);
        setGems(DEFAULT_GEMS);
        setStreak(DEFAULT_STREAK);
        setCompletedLessons([]);
      }
      setError(null);
    },
    []
  );

  // Subscribe to Supabase Auth session
  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return;
    }

    let cancelled = false;

    supabase.auth
      .getSession()
      .then(({ data, error: sessionError }) => {
        if (cancelled) return;
        if (sessionError) {
          setError(sessionError.message);
        }
        setUser(data.session?.user ?? null);
      })
      .finally(() => {
        if (!cancelled) {
          setAuthLoading(false);
        }
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (cancelled) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      setAuthLoading(false);
      if (!nextUser) {
        resetGameState();
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, [resetGameState]);

  // Fetch game data only when a user is authenticated
  useEffect(() => {
    if (!configured || !user) {
      return;
    }

    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) {
        setLoading(true);
        setError(null);
      }
    });

    fetchAllSupabaseData(user.id)
      .then((data) => {
        if (cancelled) return;
        applyBootstrap(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : "Failed to load data from Supabase.");
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [configured, user, applyBootstrap]);

  const signIn = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase is not configured.");
    }
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (authError) {
      throw new Error(authError.message);
    }
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      throw new Error("Supabase is not configured.");
    }
    const { data, error: authError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
    if (authError) {
      throw new Error(authError.message);
    }
    return { needsEmailConfirmation: !data.session };
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return;
    }
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      throw new Error(signOutError.message);
    }
    resetGameState();
  }, [resetGameState]);

  const refreshAll = useCallback(async () => {
    if (!configured || !user) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await fetchAllSupabaseData(user.id);
      applyBootstrap(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data from Supabase.");
    } finally {
      setLoading(false);
    }
  }, [configured, user, applyBootstrap]);

  const addWord = useCallback(async (input: NewWordInput) => {
    const created = await createWord(input);
    setWords((prev) => [created, ...prev]);
    return created;
  }, []);

  const removeWord = useCallback(async (id: number) => {
    await deleteWord(id);
    setWords((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addCategory = useCallback(async (input: NewCategoryInput) => {
    const created = await createCategory(input);
    setCategories((prev) => [...prev, created]);
    return created;
  }, []);

  const removeCategory = useCallback(async (id: number) => {
    await deleteCategory(id);
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    setWords((prev) =>
      prev.map((w) => (w.category_id === id ? { ...w, category_id: null } : w))
    );
  }, []);

  const selectLanguage = useCallback(
    (id: LanguageId) => {
      setSelectedLanguage(id);
      if (configured && user) {
        void saveUserProgress(user.id, { selected_language: id }).catch((err) => {
          setError(err instanceof Error ? err.message : "Failed to save language.");
        });
      }
    },
    [configured, user]
  );

  const earnGems = useCallback(
    (amount: number) => {
      const nextGems = gemsRef.current + amount;
      gemsRef.current = nextGems;
      setGems(nextGems);
      if (configured && user) {
        void saveUserProgress(user.id, { gems: nextGems }).catch((err) => {
          setError(err instanceof Error ? err.message : "Failed to save gems.");
        });
      }
    },
    [configured, user]
  );

  const completeLesson = useCallback(
    (lessonId: string) => {
      const nextGems = gemsRef.current + 20;
      const nextCompleted = completedRef.current.includes(lessonId)
        ? completedRef.current
        : [...completedRef.current, lessonId];
      gemsRef.current = nextGems;
      completedRef.current = nextCompleted;
      setGems(nextGems);
      setCompletedLessons(nextCompleted);
      if (configured && user) {
        void saveUserProgress(user.id, {
          gems: nextGems,
          completed_lessons: nextCompleted,
        }).catch((err) => {
          setError(err instanceof Error ? err.message : "Failed to save progress.");
        });
      }
    },
    [configured, user]
  );

  return {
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
  };
}
