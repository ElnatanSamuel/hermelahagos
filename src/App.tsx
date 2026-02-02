import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ContactSection } from "./components/ContactSection";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto max-w-5xl px-4 py-6 sm:px-6 md:px-8 md:py-4">
        <Header />
      </header>
      <main className="flex flex-col gap-10 pb-10 md:gap-16">
        <Hero />
        <div className="mx-auto max-w-5xl px-4 sm:px-6 md:px-8 space-y-10 md:space-y-12">
          <About />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}

export default App;
