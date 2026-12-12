"use client";

import { projects } from "@/app/data/projects";
import { ui } from "@/app/i18n/content";
import { useLang } from "@/app/i18n/LangProvider";

export default function Projects() {
  const { lang } = useLang();
  const t = ui.projects;

  return (
    <section id="projetos" className="max-w-4xl mx-auto px-6 py-12 scroll-mt-16">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">{ui.sections.projects[lang]}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="flex flex-col border border-slate-800 rounded-lg p-5 hover:border-emerald-400/50 transition-colors"
          >
            <div className="flex justify-between items-start gap-2 mb-2">
              <h3 className="font-semibold text-slate-100">{project.title}</h3>
              {project.status === "em-desenvolvimento" && (
                <span className="shrink-0 text-xs font-mono text-amber-400 border border-amber-400/30 rounded px-2 py-0.5">
                  {t.wip[lang]}
                </span>
              )}
            </div>
            <p className="text-slate-400 text-sm mb-4 flex-1">{project.description[lang]}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techs.map((tech) => (
                <span key={tech} className="text-xs font-mono text-emerald-400">
                  #{tech}
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {t.code[lang]}
                </a>
              ) : (
                <span className="text-slate-500">{t.private[lang]}</span>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  {t.demo[lang]}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
