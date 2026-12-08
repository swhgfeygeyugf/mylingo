"use client";

import React, { useMemo, useState } from "react";
import type {
  CategoryRow,
  LanguageId,
  LanguageRow,
  ScreenId,
  WordRow,
} from "../data/mylingoData";
import type { NewCategoryInput, NewWordInput } from "../lib/supabase";
import { BottomNav } from "./BottomNav";
import { WordQuizCard } from "./WordQuizCard";

interface WordsScreenProps {
  configured: boolean;
  languages: LanguageRow[];
  categories: CategoryRow[];
  words: WordRow[];
  selectedLanguage: LanguageId;
  loading: boolean;
  error: string | null;
  gems: number;
  onRefresh: () => Promise<void>;
  onAddWord: (input: NewWordInput) => Promise<WordRow>;
  onDeleteWord: (id: number) => Promise<void>;
  onAddCategory: (input: NewCategoryInput) => Promise<CategoryRow>;
  onDeleteCategory: (id: number) => Promise<void>;
  onEarnGems: (amount: number) => void;
  onNavigate: (screen: ScreenId) => void;
}

type WordsTab = "quiz" | "list";

const OPTION_KEYS = ["option_1", "option_2", "option_3", "option_4"] as const;
const CATEGORY_COLORS = ["#EE5B47", "#F5C74F", "#9BB0A1", "#D5EE8C", "#8885FA"];

export function WordsScreen({
  configured,
  languages,
  categories,
  words,
  selectedLanguage,
  loading,
  error,
  gems,
  onRefresh,
  onAddWord,
  onDeleteWord,
  onAddCategory,
  onDeleteCategory,
  onEarnGems,
  onNavigate,
}: WordsScreenProps) {
  const [tab, setTab] = useState<WordsTab>("quiz");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | "all">("all");
  const [filterByActiveLang, setFilterByActiveLang] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [rewardedIds, setRewardedIds] = useState<number[]>([]);

  // Add-word form state
  const [showForm, setShowForm] = useState(false);
  const [wordText, setWordText] = useState("");
  const [options, setOptions] = useState<[string, string, string, string]>(["", "", "", ""]);
  const [correctIndex, setCorrectIndex] = useState<number>(0);
  const [formCategoryId, setFormCategoryId] = useState<string>("");
  const [formLanguageId, setFormLanguageId] = useState<string>(selectedLanguage);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Add-category mini form state
  const [showCatForm, setShowCatForm] = useState(false);
  const [catTitle, setCatTitle] = useState("");
  const [catColor, setCatColor] = useState(CATEGORY_COLORS[0]);
  const [savingCat, setSavingCat] = useState(false);

  const [actionError, setActionError] = useState<string | null>(null);

  const categoriesById = useMemo(() => {
    const map = new Map<number, CategoryRow>();
    for (const cat of categories) {
      map.set(cat.id, cat);
    }
    return map;
  }, [categories]);

  const languagesById = useMemo(() => {
    const map = new Map<string, LanguageRow>();
    for (const lang of languages) {
      map.set(lang.id, lang);
    }
    return map;
  }, [languages]);

  const filteredWords = useMemo(() => {
    return words.filter((item) => {
      if (selectedCategoryId !== "all" && item.category_id !== selectedCategoryId) {
        return false;
      }
      if (filterByActiveLang && item.language_id !== selectedLanguage) {
        return false;
      }
      return true;
    });
  }, [words, selectedCategoryId, filterByActiveLang, selectedLanguage]);

  const safeIndex =
    filteredWords.length === 0 ? 0 : Math.min(quizIndex, filteredWords.length - 1);
  const currentWord = filteredWords[safeIndex] ?? null;
  const displayedError = actionError ?? error;
  const activeLanguageObj = languagesById.get(selectedLanguage);

  const handleSelectCategory = (catId: number | "all") => {
    setSelectedCategoryId(catId);
    setQuizIndex(0);
    setSelectedOption(null);
  };

  const handleSelectQuizOption = (option: string) => {
    if (!currentWord || selectedOption !== null) {
      return;
    }
    setSelectedOption(option);
    if (option === currentWord.correct_answer && !rewardedIds.includes(currentWord.id)) {
      setRewardedIds((prev) => [...prev, currentWord.id]);
      onEarnGems(10);
    }
  };

  const handleMoveQuiz = (nextIdx: number) => {
    setQuizIndex(nextIdx);
    setSelectedOption(null);
  };

  const handleOptionChange = (index: number, value: string) => {
    setOptions((prev) => {
      const next: [string, string, string, string] = [...prev] as [string, string, string, string];
      next[index] = value;
      return next;
    });
  };

  const handleCreateWord = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setSaving(true);
    try {
      const parsedCatId = formCategoryId
        ? Number(formCategoryId)
        : selectedCategoryId !== "all"
        ? selectedCategoryId
        : null;
      await onAddWord({
        word: wordText,
        option_1: options[0],
        option_2: options[1],
        option_3: options[2],
        option_4: options[3],
        correct_answer: options[correctIndex] ?? "",
        category_id: parsedCatId,
        language_id: formLanguageId || null,
      });
      setQuizIndex(0);
      setSelectedOption(null);
      setWordText("");
      setOptions(["", "", "", ""]);
      setCorrectIndex(0);
      setShowForm(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Не удалось сохранить слово.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteWord = async (id: number) => {
    setDeletingId(id);
    setActionError(null);
    try {
      await onDeleteWord(id);
      setSelectedOption(null);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Не удалось удалить слово.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setActionError(null);
    setSavingCat(true);
    try {
      const created = await onAddCategory({
        title: catTitle,
        color: catColor,
      });
      setCatTitle("");
      setShowCatForm(false);
      setSelectedCategoryId(created.id);
      setFormCategoryId(String(created.id));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Не удалось создать категорию.");
    } finally {
      setSavingCat(false);
    }
  };

  const handleDeleteCategory = async (catId: number) => {
    setActionError(null);
    try {
      await onDeleteCategory(catId);
      if (selectedCategoryId === catId) {
        setSelectedCategoryId("all");
      }
      if (formCategoryId === String(catId)) {
        setFormCategoryId("");
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Не удалось удалить категорию.");
    }
  };

  const currentWordCategory =
    currentWord?.category_id !== null && currentWord?.category_id !== undefined
      ? categoriesById.get(currentWord.category_id)
      : undefined;

  return (
    <div className="flex flex-col h-full bg-[#18181A] text-white relative overflow-hidden">
      {/* Header */}
      <header className="px-5 pt-4 pb-2 flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-[21px] font-bold tracking-tight text-white">Word Bank</h1>
          <p className="text-[11px] text-white/55">
            {configured
              ? `${words.length} words • ${categories.length} categories`
              : "Supabase setup required"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 h-8 rounded-full bg-[#242429] text-[11.5px] font-bold text-[#F5C74F]">
            <span aria-hidden="true">💎</span>
            <span>{gems}</span>
          </span>
          {configured && (
            <button
              type="button"
              onClick={() => void onRefresh()}
              disabled={loading}
              aria-label="Refresh from Supabase"
              title="Refresh from Supabase"
              className="w-8 h-8 rounded-full bg-white text-[#18181A] flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-transform cursor-pointer disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Mode Tabs & Category Filter Chips */}
      {configured && (
        <div className="px-4 pb-2 flex flex-col gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-[#242429] p-1 rounded-full">
            <button
              type="button"
              onClick={() => setTab("quiz")}
              className={`flex-1 h-8 rounded-full text-xs font-bold transition-all cursor-pointer ${
                tab === "quiz"
                  ? "bg-[#EE5B47] text-white shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Quiz ({filteredWords.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("list")}
              className={`flex-1 h-8 rounded-full text-xs font-bold transition-all cursor-pointer ${
                tab === "list"
                  ? "bg-white text-[#18181A] shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Dictionary & Add
            </button>
          </div>

          {/* Horizontal Category Pills + Language Toggle */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`px-3 h-7 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                selectedCategoryId === "all"
                  ? "bg-white text-[#18181A]"
                  : "bg-[#242429] text-white/70 hover:text-white"
              }`}
            >
              All ({words.length})
            </button>
            {categories.map((cat) => {
              const count = words.filter((w) => w.category_id === cat.id).length;
              const active = selectedCategoryId === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-2.5 h-7 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                    active
                      ? "bg-white text-[#18181A]"
                      : "bg-[#242429] text-white/75 hover:text-white"
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span>
                    {cat.title} ({count})
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setFilterByActiveLang((prev) => !prev);
                setQuizIndex(0);
                setSelectedOption(null);
              }}
              className={`px-2.5 h-7 rounded-full text-[11px] font-bold shrink-0 cursor-pointer border transition-colors ${
                filterByActiveLang
                  ? "bg-[#8885FA] border-[#8885FA] text-white"
                  : "bg-transparent border-white/15 text-white/65 hover:text-white"
              }`}
            >
              {filterByActiveLang
                ? `Only ${activeLanguageObj?.name ?? selectedLanguage}`
                : "All langs"}
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 px-4 pb-3 overflow-y-auto no-scrollbar">
        {!configured ? (
          <div className="rounded-[24px] bg-[#222226] border border-white/10 p-4 text-xs leading-relaxed text-white/80">
            <p className="text-sm font-bold text-white">Подключите Supabase в .env.local</p>
            <p className="mt-1.5 text-white/65">
              Добавьте URL и ключ в{" "}
              <code className="px-1.5 py-0.5 rounded bg-black/40 text-[#D5EE8C]">.env.local</code>{" "}
              и перезапустите сервер.
            </p>
          </div>
        ) : (
          <>
            {displayedError && (
              <div className="mb-3 rounded-2xl bg-[#EE5B47]/15 border border-[#EE5B47]/40 px-3.5 py-2.5 text-xs text-[#FFB4AA]">
                <p className="font-bold">Supabase error</p>
                <p className="mt-0.5">{displayedError}</p>
              </div>
            )}

            {loading ? (
              <div className="rounded-[24px] bg-[#222226] border border-white/10 p-6 text-center text-xs text-white/60">
                Loading from Supabase...
              </div>
            ) : tab === "quiz" ? (
              currentWord ? (
                <div className="flex flex-col gap-3">
                  <WordQuizCard
                    item={currentWord}
                    index={safeIndex}
                    total={filteredWords.length}
                    selectedOption={selectedOption}
                    onSelectOption={handleSelectQuizOption}
                    accentColor={currentWordCategory?.color ?? "#F5C74F"}
                  />

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleMoveQuiz(Math.max(0, safeIndex - 1))}
                      disabled={safeIndex === 0}
                      className="px-4 h-10 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold disabled:opacity-35 cursor-pointer disabled:cursor-default"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleMoveQuiz(
                          safeIndex + 1 < filteredWords.length ? safeIndex + 1 : 0
                        )
                      }
                      className="flex-1 h-10 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] text-white text-xs font-bold cursor-pointer"
                    >
                      {safeIndex + 1 < filteredWords.length ? "Next Word →" : "Restart Quiz ↻"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-[24px] bg-[#222226] border border-white/10 p-5 text-center">
                  <p className="text-sm font-bold text-white">Нет слов по выбранному фильтру</p>
                  <p className="mt-1.5 text-xs text-white/60">
                    Выберите «All» или добавьте новое слово в эту категорию.
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2">
                    {(selectedCategoryId !== "all" || filterByActiveLang) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategoryId("all");
                          setFilterByActiveLang(false);
                        }}
                        className="px-3.5 h-9 rounded-full bg-white/10 text-xs font-bold text-white cursor-pointer"
                      >
                        Reset Filter
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setTab("list");
                        setShowForm(true);
                      }}
                      className="px-4 h-9 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] text-xs font-bold text-white cursor-pointer"
                    >
                      + Add Word
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="flex flex-col gap-3">
                {/* Action buttons: Add Word & Add Category */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm((prev) => !prev);
                      setShowCatForm(false);
                    }}
                    className="h-9 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] text-xs font-bold text-white shadow cursor-pointer"
                  >
                    {showForm ? "Close Word" : "+ Add Word"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCatForm((prev) => !prev);
                      setShowForm(false);
                    }}
                    className="h-9 rounded-full bg-[#2A2A30] hover:bg-[#35353D] border border-white/10 text-xs font-bold text-white cursor-pointer"
                  >
                    {showCatForm ? "Close Cat" : "+ Category"}
                  </button>
                </div>

                {/* Add Category Mini Form */}
                {showCatForm && (
                  <form
                    onSubmit={(e) => void handleCreateCategory(e)}
                    className="rounded-[22px] bg-[#222226] border border-white/10 p-3.5 flex flex-col gap-2.5"
                  >
                    <label className="text-[10.5px] font-bold uppercase tracking-wider text-white/60">
                      New Category (Supabase)
                    </label>
                    <input
                      type="text"
                      value={catTitle}
                      onChange={(e) => setCatTitle(e.target.value)}
                      placeholder="e.g. Business"
                      required
                      className="w-full h-9 rounded-xl bg-[#18181A] border border-white/10 px-3 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#F5C74F]"
                    />
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {CATEGORY_COLORS.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setCatColor(c)}
                            style={{ backgroundColor: c }}
                            aria-label={`Color ${c}`}
                            className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                              catColor === c ? "ring-2 ring-white scale-110" : "opacity-65"
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="submit"
                        disabled={savingCat}
                        className="px-4 h-8 rounded-full bg-[#D5EE8C] text-[#18181A] text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        {savingCat ? "Saving..." : "Save"}
                      </button>
                    </div>

                    {categories.length > 0 && (
                      <div className="pt-2 border-t border-white/10 flex flex-wrap gap-1.5">
                        {categories.map((cat) => (
                          <span
                            key={cat.id}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#18181A] text-[10.5px] text-white/80"
                          >
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: cat.color }}
                            />
                            {cat.title}
                            <button
                              type="button"
                              onClick={() => void handleDeleteCategory(cat.id)}
                              aria-label={`Delete category ${cat.title}`}
                              className="text-white/45 hover:text-[#EE5B47] cursor-pointer ml-0.5"
                            >
                              ✕
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </form>
                )}

                {/* Add Word Form */}
                {showForm && (
                  <form
                    onSubmit={(e) => void handleCreateWord(e)}
                    className="rounded-[22px] bg-[#222226] border border-white/10 p-3.5 flex flex-col gap-2.5"
                  >
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-1">
                          Category
                        </label>
                        <select
                          value={
                            formCategoryId ||
                            (selectedCategoryId !== "all" ? String(selectedCategoryId) : "")
                          }
                          onChange={(e) => setFormCategoryId(e.target.value)}
                          className="w-full h-8 rounded-xl bg-[#18181A] border border-white/10 px-2 text-xs text-white focus:outline-none focus:border-[#EE5B47]"
                        >
                          <option value="">No category</option>
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                              {cat.title}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-1">
                          Language
                        </label>
                        <select
                          value={formLanguageId}
                          onChange={(e) => setFormLanguageId(e.target.value)}
                          className="w-full h-8 rounded-xl bg-[#18181A] border border-white/10 px-2 text-xs text-white focus:outline-none focus:border-[#EE5B47]"
                        >
                          <option value="">Any language</option>
                          {languages.map((lang) => (
                            <option key={lang.id} value={lang.id}>
                              {lang.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-white/60 mb-1">
                        Word
                      </label>
                      <input
                        type="text"
                        value={wordText}
                        onChange={(e) => setWordText(e.target.value)}
                        placeholder="e.g. Ciao"
                        required
                        className="w-full h-9 rounded-xl bg-[#18181A] border border-white/10 px-3 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE5B47]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                        4 Options (mark the correct answer)
                      </span>
                      {options.map((val, idx) => {
                        const isSelectedCorrect = correctIndex === idx;
                        return (
                          <div key={idx} className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setCorrectIndex(idx)}
                              title="Mark as correct answer"
                              className={`w-7 h-7 rounded-full text-[11px] font-bold shrink-0 cursor-pointer transition-colors ${
                                isSelectedCorrect
                                  ? "bg-[#D5EE8C] text-[#18181A]"
                                  : "bg-[#18181A] text-white/50 border border-white/10 hover:text-white"
                              }`}
                            >
                              {isSelectedCorrect ? "✓" : idx + 1}
                            </button>
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => handleOptionChange(idx, e.target.value)}
                              placeholder={`Option ${idx + 1}`}
                              required
                              className="flex-1 h-8 rounded-xl bg-[#18181A] border border-white/10 px-2.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#D5EE8C]"
                            />
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="submit"
                      disabled={saving}
                      className="mt-1 h-9 rounded-full bg-[#D5EE8C] hover:bg-[#c7e672] text-[#18181A] text-xs font-bold cursor-pointer disabled:opacity-50"
                    >
                      {saving ? "Saving..." : "Save to Supabase"}
                    </button>
                  </form>
                )}

                {/* Words List */}
                {filteredWords.length === 0 ? (
                  <p className="text-center text-xs text-white/50 py-4">
                    No words in this filter yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {filteredWords.map((item) => {
                      const cat =
                        item.category_id !== null ? categoriesById.get(item.category_id) : undefined;
                      const lang = item.language_id ? languagesById.get(item.language_id) : undefined;

                      return (
                        <div
                          key={item.id}
                          className="rounded-2xl bg-[#222226] border border-white/[0.08] p-3 flex items-start justify-between gap-2"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <p className="text-sm font-bold text-white break-words">
                                {item.word}
                              </p>
                              <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-[#D5EE8C]/20 text-[#D5EE8C]">
                                {item.correct_answer}
                              </span>
                              {cat && (
                                <span
                                  style={{ backgroundColor: `${cat.color}25`, color: cat.color }}
                                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                >
                                  {cat.title}
                                </span>
                              )}
                              {lang && (
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/75">
                                  {lang.name}
                                </span>
                              )}
                            </div>
                            <div className="mt-1.5 flex flex-wrap gap-1">
                              {OPTION_KEYS.map((key) => {
                                const opt = item[key];
                                const isRight = opt === item.correct_answer;
                                return (
                                  <span
                                    key={key}
                                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                                      isRight
                                        ? "bg-white/15 text-white font-semibold"
                                        : "bg-white/5 text-white/50"
                                    }`}
                                  >
                                    {opt}
                                  </span>
                                );
                              })}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => void handleDeleteWord(item.id)}
                            disabled={deletingId === item.id}
                            aria-label={`Delete ${item.word}`}
                            className="w-7 h-7 rounded-full bg-white/5 hover:bg-[#EE5B47]/30 text-white/60 hover:text-white flex items-center justify-center text-xs shrink-0 cursor-pointer disabled:opacity-40"
                          >
                            {deletingId === item.id ? "…" : "✕"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* Bottom Dock */}
      <BottomNav activeScreen="words" onNavigate={onNavigate} />
    </div>
  );
}
