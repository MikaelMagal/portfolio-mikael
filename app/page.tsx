import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Experience from "@/app/components/Experience";
import Projects from "@/app/components/Projects";
import Skills from "@/app/components/Skills";
import Footer from "@/app/components/Footer";
import { LangProvider } from "@/app/i18n/LangProvider";

export default function Home() {
  return (
    <LangProvider>
      <main className="min-h-screen bg-slate-950">
        <Header />
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Footer />
      </main>
    </LangProvider>
  );
}
