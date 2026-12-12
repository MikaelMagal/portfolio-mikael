"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Lang } from "@/app/i18n/content";

type Ctx = { lang: Lang; setLang: (lang: Lang) => void };

const LangContext = createContext<Ctx>({ lang: "pt", setLang: () => {} });

const listeners = new Set<() => void>();

function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setLang(next: Lang) {
  try {
    localStorage.setItem("lang", next);
  } catch {}
  listeners.forEach((l) => l());
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore<Lang>(subscribe, readLang, () => "pt");

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
