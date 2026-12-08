"use client";

import React, { useState } from "react";

interface AuthScreenProps {
  configured: boolean;
  onSignIn: (email: string, password: string) => Promise<void>;
  onSignUp: (email: string, password: string) => Promise<{ needsEmailConfirmation: boolean }>;
}

type AuthMode = "signin" | "signup";

export function AuthScreen({ configured, onSignIn, onSignUp }: AuthScreenProps) {
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);

    try {
      if (mode === "signin") {
        await onSignIn(email, password);
      } else {
        const result = await onSignUp(email, password);
        if (result.needsEmailConfirmation) {
          setNotice(
            "Аккаунт создан! Подтвердите email по ссылке из письма (или отключите Confirm Email в Supabase Auth) и войдите."
          );
          setMode("signin");
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ошибка авторизации.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#18181A] text-white px-5 pt-6 pb-6 relative overflow-y-auto no-scrollbar">
      {/* Top Badge & Title */}
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#242429] border border-white/10 text-[11px] font-bold tracking-wide text-white/85">
          <span className="w-2 h-2 rounded-full bg-[#EE5B47]" />
          MYLINGO AUTH
        </span>

        <h1 className="mt-4 text-[28px] leading-[1.1] font-extrabold tracking-tight text-white">
          Войдите, чтобы
          <br />
          начать игру
        </h1>
        <p className="mt-2 text-xs text-white/60 leading-relaxed">
          Уроки, словарь и ваш прогресс доступны только авторизованным пользователям.
        </p>
      </div>

      {!configured ? (
        <div className="mt-6 rounded-[24px] bg-[#222226] border border-white/10 p-4 text-xs text-white/75">
          <p className="font-bold text-white">Supabase не настроен</p>
          <p className="mt-1.5">
            Добавьте <code className="text-[#D5EE8C]">NEXT_PUBLIC_SUPABASE_URL</code> и{" "}
            <code className="text-[#D5EE8C]">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> в{" "}
            <code className="text-[#D5EE8C]">.env.local</code>.
          </p>
        </div>
      ) : (
        <div className="mt-6 flex-1 flex flex-col">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 bg-[#242429] p-1 rounded-full">
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError(null);
              }}
              className={`flex-1 h-9 rounded-full text-xs font-bold transition-all cursor-pointer ${
                mode === "signin"
                  ? "bg-[#EE5B47] text-white shadow-sm"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Войти
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
              }}
              className={`flex-1 h-9 rounded-full text-xs font-bold transition-all cursor-pointer ${
                mode === "signup"
                  ? "bg-white text-[#18181A] shadow-sm"
                  : "text-white/65 hover:text-white"
              }`}
            >
              Регистрация
            </button>
          </div>

          <form
            onSubmit={(e) => void handleSubmit(e)}
            className="mt-4 rounded-[26px] bg-[#222226] border border-white/10 p-4 flex flex-col gap-3"
          >
            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-white/60 mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="w-full h-10 rounded-xl bg-[#18181A] border border-white/10 px-3 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE5B47]"
              />
            </div>

            <div>
              <label className="block text-[10.5px] font-bold uppercase tracking-wider text-white/60 mb-1.5">
                Пароль
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Минимум 6 символов"
                minLength={6}
                required
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                className="w-full h-10 rounded-xl bg-[#18181A] border border-white/10 px-3 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#EE5B47]"
              />
            </div>

            {error && (
              <div className="rounded-xl bg-[#EE5B47]/15 border border-[#EE5B47]/40 px-3 py-2 text-[11.5px] text-[#FFB4AA]">
                {error}
              </div>
            )}

            {notice && (
              <div className="rounded-xl bg-[#D5EE8C]/15 border border-[#D5EE8C]/40 px-3 py-2 text-[11.5px] text-[#D5EE8C]">
                {notice}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 h-11 rounded-full bg-[#EE5B47] hover:bg-[#e14b37] active:scale-[0.98] text-white text-xs font-bold shadow-[0_10px_22px_-8px_rgba(238,91,71,0.7)] transition-all cursor-pointer disabled:opacity-50"
            >
              {submitting
                ? "Подождите..."
                : mode === "signin"
                ? "Войти в игру →"
                : "Создать аккаунт →"}
            </button>
          </form>

          <div className="mt-auto pt-4 text-center text-[11px] text-white/45">
            Protected by Supabase Auth
          </div>
        </div>
      )}
    </div>
  );
}
