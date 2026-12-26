"use client";

import * as React from "react";

export type SageLang = "zh" | "en";

const STORAGE_KEY = "sage_lang";

const TITLES: Record<SageLang, string> = {
  zh: "Sage · 出海品牌的 AI 原生团队",
  en: "Sage · AI-Native Team for Cross-Border Brands",
};

interface LangContextValue {
  lang: SageLang;
  setLang: (next: SageLang) => void;
  toggleLang: () => void;
}

const LangContext = React.createContext<LangContextValue | null>(null);

function applyDocumentLang(next: SageLang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  document.title = TITLES[next];
  const skipLink = document.querySelector<HTMLAnchorElement>('a[href="#main"]');
  if (skipLink) {
    skipLink.textContent = next === "en" ? "Skip to content" : "跳转到正文";
  }
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<SageLang>("zh");

  React.useEffect(() => {
    let initial: SageLang = "zh";
    try {
      const param = new URLSearchParams(window.location.search).get("lang");
      if (param === "en" || param === "zh") {
        initial = param;
      } else {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "en" || stored === "zh") {
          initial = stored;
        }
      }
    } catch {
      // ignore storage or URL parsing errors
    }

    if (initial === "en") {
      setLangState("en");
      applyDocumentLang("en");
      window.dispatchEvent(new CustomEvent("sage:lang-change", { detail: { lang: "en" } }));
    }
  }, []);

  const setLang = React.useCallback((next: SageLang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
    applyDocumentLang(next);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("sage:lang-change", { detail: { lang: next } }));
    }
  }, []);

  const toggleLang = React.useCallback(() => {
    setLang(lang === "zh" ? "en" : "zh");
  }, [lang, setLang]);

  const value = React.useMemo<LangContextValue>(
    () => ({ lang, setLang, toggleLang }),
    [lang, setLang, toggleLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = React.useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return ctx;
}
