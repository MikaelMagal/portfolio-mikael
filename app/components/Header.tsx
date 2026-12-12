"use client";

import { ui } from "@/app/i18n/content";
import { useLang } from "@/app/i18n/LangProvider";
import { cvHref } from "@/app/data/contact";

export default function Header() {
  const { lang, setLang } = useLang();
  const t = ui.nav;

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
      <nav className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
        <span className="font-mono text-emerald-400 text-sm">mikael.dev</span>
        <div className="flex items-center gap-4 md:gap-6 text-sm text-slate-300">
          <a href="#sobre" className="hidden sm:inline hover:text-emerald-400 transition-colors">{t.about[lang]}</a>
          <a href="#experiencia" className="hidden sm:inline hover:text-emerald-400 transition-colors">{t.experience[lang]}</a>
          <a href="#projetos" className="hidden sm:inline hover:text-emerald-400 transition-colors">{t.projects[lang]}</a>
          <a href="#skills" className="hidden md:inline hover:text-emerald-400 transition-colors">{t.skills[lang]}</a>
          <a
            href={cvHref[lang]}
            download
            className="rounded border border-emerald-400/60 px-3 py-1 text-emerald-400 hover:bg-emerald-400/10 transition-colors"
          >
            {t.cv[lang]}
          </a>
          <div className="flex rounded border border-slate-700 font-mono text-xs overflow-hidden" role="group" aria-label="Idioma / Language">
            {(["pt", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-2 py-1 transition-colors ${
                  lang === l ? "bg-emerald-400 text-slate-950" : "text-slate-400 hover:text-emerald-400"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
