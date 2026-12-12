import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/app/data/contact";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-12">
      <div className="max-w-4xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-col md:flex-row justify-between gap-4">
        <span>© 2026 - Mikael Vieira Magalhães</span>
        <div className="flex flex-wrap gap-4">
          <a href={`mailto:${EMAIL}`} className="hover:text-emerald-400 transition-colors">
            {EMAIL}
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
            GitHub
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
