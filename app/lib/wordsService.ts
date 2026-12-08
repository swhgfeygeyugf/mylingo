import {
  getSupabaseClient,
  type CategoryRow,
  type LanguageRow,
  type LessonRow,
  type NewCategoryInput,
  type NewWordInput,
  type PerformancePointRow,
  type UserProgressRow,
  type WordRow,
} from "./supabase";

const WORD_COLUMNS =
  "id, word, option_1, option_2, option_3, option_4, correct_answer, created_at, category_id, language_id";

const CATEGORY_COLUMNS = "id, slug, title, description, color, sort_order, created_at";

function requireClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error(
      "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
    );
  }
  return client;
}

function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
  return base || `cat-${Date.now()}`;
}

export interface SupabaseBootstrapData {
  languages: LanguageRow[];
  categories: CategoryRow[];
  lessons: LessonRow[];
  words: WordRow[];
  progress: UserProgressRow | null;
  performancePoints: PerformancePointRow[];
}

/**
 * Loads all MyLingo data from Supabase in parallel for the signed-in user.
 */
export async function fetchAllSupabaseData(userKey: string): Promise<SupabaseBootstrapData> {
  const supabase = requireClient();

  const [
    languagesRes,
    categoriesRes,
    lessonsRes,
    wordsRes,
    progressRes,
    pointsRes,
  ] = await Promise.all([
    supabase
      .from("languages")
      .select("id, name, native_name, gradient, text_color, greeting, sort_order")
      .order("sort_order", { ascending: true }),
    supabase
      .from("categories")
      .select(CATEGORY_COLUMNS)
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true }),
    supabase
      .from("lessons")
      .select(
        "id, category_id, title, subtitle, bg_color, rotation, z_index, level_tag, duration, sort_order"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("words")
      .select(WORD_COLUMNS)
      .order("created_at", { ascending: false }),
    supabase
      .from("user_progress")
      .select("id, user_key, selected_language, gems, streak, completed_lessons, updated_at")
      .eq("user_key", userKey)
      .maybeSingle(),
    supabase
      .from("performance_points")
      .select("id, tab, day, value, sort_order")
      .order("sort_order", { ascending: true }),
  ]);

  for (const res of [
    languagesRes,
    categoriesRes,
    lessonsRes,
    wordsRes,
    progressRes,
    pointsRes,
  ]) {
    if (res.error) {
      throw new Error(res.error.message);
    }
  }

  return {
    languages: (languagesRes.data ?? []) as LanguageRow[],
    categories: (categoriesRes.data ?? []) as CategoryRow[],
    lessons: (lessonsRes.data ?? []) as LessonRow[],
    words: (wordsRes.data ?? []) as WordRow[],
    progress: (progressRes.data ?? null) as UserProgressRow | null,
    performancePoints: (pointsRes.data ?? []) as PerformancePointRow[],
  };
}

/**
 * Fetches all saved words and their four translation options from the `words` table.
 */
export async function fetchWords(): Promise<WordRow[]> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from("words")
    .select(WORD_COLUMNS)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as WordRow[];
}

/**
 * Inserts a new word and validates that `correct_answer` matches one of the four options.
 */
export async function createWord(input: NewWordInput): Promise<WordRow> {
  const payload = {
    word: input.word.trim(),
    option_1: input.option_1.trim(),
    option_2: input.option_2.trim(),
    option_3: input.option_3.trim(),
    option_4: input.option_4.trim(),
    correct_answer: input.correct_answer.trim(),
    category_id: input.category_id ?? null,
    language_id: input.language_id || null,
  };

  if (
    !payload.word ||
    !payload.option_1 ||
    !payload.option_2 ||
    !payload.option_3 ||
    !payload.option_4
  ) {
    throw new Error("Заполните слово и все 4 варианта перевода.");
  }

  const options = [
    payload.option_1,
    payload.option_2,
    payload.option_3,
    payload.option_4,
  ];
  if (!options.includes(payload.correct_answer)) {
    throw new Error("Правильный ответ должен совпадать с одним из 4 вариантов.");
  }

  const supabase = requireClient();
  const { data, error } = await supabase
    .from("words")
    .insert(payload)
    .select(WORD_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as WordRow;
}

/**
 * Deletes a word entry by its primary key id.
 */
export async function deleteWord(id: number): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.from("words").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Creates a new word category in the `categories` table.
 */
export async function createCategory(input: NewCategoryInput): Promise<CategoryRow> {
  const title = input.title.trim();
  if (!title) {
    throw new Error("Введите название категории.");
  }

  const supabase = requireClient();
  const { data, error } = await supabase
    .from("categories")
    .insert({
      slug: slugifyTitle(title),
      title,
      description: input.description?.trim() ?? "",
      color: input.color?.trim() || "#EE5B47",
    })
    .select(CATEGORY_COLUMNS)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as CategoryRow;
}

/**
 * Deletes a category by id (`words.category_id` is set to null via ON DELETE SET NULL).
 */
export async function deleteCategory(id: number): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

/**
 * Updates the user progress row in `user_progress` for the signed-in user.
 */
export async function saveUserProgress(
  userKey: string,
  patch: Partial<Pick<UserProgressRow, "selected_language" | "gems" | "streak" | "completed_lessons">>
): Promise<UserProgressRow> {
  const supabase = requireClient();
  const { data, error } = await supabase
    .from("user_progress")
    .upsert(
      {
        user_key: userKey,
        ...patch,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_key" }
    )
    .select("id, user_key, selected_language, gems, streak, completed_lessons, updated_at")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as UserProgressRow;
}
