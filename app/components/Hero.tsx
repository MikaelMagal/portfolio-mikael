"use client";

import { ui } from "@/app/i18n/content";
import { useLang } from "@/app/i18n/LangProvider";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, cvHref } from "@/app/data/contact";

export default function Hero() {
  const { lang } = useLang();
  const t = ui.hero;

  return (
    <section id="sobre" className="max-w-4xl mx-auto px-6 py-20 scroll-mt-16">
      <p className="font-mono text-emerald-400 text-sm mb-2">{t.greeting[lang]}</p>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-100 mb-2">Mikael Vieira Magalhães</h1>
      <h2 className="text-xl md:text-2xl text-slate-400 mb-8">{t.role[lang]}</h2>
      <p className="text-slate-400 leading-relaxed max-w-2xl mb-4">{t.p1[lang]}</p>
      <p className="text-slate-400 leading-relaxed max-w-2xl mb-4">{t.p2[lang]}</p>
      <p className="text-slate-400 leading-relaxed max-w-2xl mb-6">{t.p3[lang]}</p>
      <p className="text-emerald-400 font-mono text-sm mb-8">{t.open[lang]}</p>
      <div className="flex flex-wrap gap-3 text-sm">
        <a
          href={`mailto:${EMAIL}`}
          className="rounded bg-emerald-400 px-4 py-2 font-semibold text-slate-950 hover:bg-emerald-300 transition-colors"
        >
          {t.contact[lang]}
        </a>
        <a
          href={cvHref[lang]}
          download
          className="rounded border border-slate-700 px-4 py-2 text-slate-200 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
        >
          {ui.nav.cv[lang]}
        </a>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-slate-700 px-4 py-2 text-slate-200 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
        >
          GitHub
        </a>
        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded border border-slate-700 px-4 py-2 text-slate-200 hover:border-emerald-400 hover:text-emerald-400 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
