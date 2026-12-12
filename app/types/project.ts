import type { Lang } from "@/app/i18n/content";

export type Project = {
  slug: string;
  title: string;
  description: Record<Lang, string>;
  techs: string[];
  githubUrl?: string;
  demoUrl?: string;
  status: "concluido" | "em-desenvolvimento";
  featured?: boolean;
};
