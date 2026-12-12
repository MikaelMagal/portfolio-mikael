"use client";

import { skillGroups, ui } from "@/app/i18n/content";
import { useLang } from "@/app/i18n/LangProvider";

export default function Skills() {
  const { lang } = useLang();

  return (
    <section id="skills" className="max-w-4xl mx-auto px-6 py-12 scroll-mt-16">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">{ui.sections.skills[lang]}</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {skillGroups.map((group) => (
          <div key={group.title.pt}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-500 mb-2">{group.title[lang]}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full border border-slate-700 text-slate-300 text-sm font-mono"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
