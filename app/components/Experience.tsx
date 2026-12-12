"use client";

import { experiences, ui } from "@/app/i18n/content";
import { useLang } from "@/app/i18n/LangProvider";

export default function Experience() {
  const { lang } = useLang();

  return (
    <section id="experiencia" className="max-w-4xl mx-auto px-6 py-12 scroll-mt-16">
      <h2 className="text-2xl font-bold text-slate-100 mb-8">{ui.sections.experience[lang]}</h2>
      <ol className="relative border-l border-slate-800 space-y-10">
        {experiences.map((exp) => (
          <li key={exp.company} className="ml-6">
            <span className="absolute -left-1.5 mt-1.5 h-3 w-3 rounded-full bg-emerald-400" aria-hidden />
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-2">
              <h3 className="font-semibold text-slate-100">
                {exp.role[lang]} <span className="text-emerald-400">· {exp.company}</span>
              </h3>
              <span className="font-mono text-xs text-slate-500">
                {exp.period[lang]} · {exp.location[lang]}
              </span>
            </div>
            <ul className="list-disc ml-5 space-y-1 text-sm text-slate-400">
              {exp.bullets.map((b) => (
                <li key={b.pt}>{b[lang]}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
