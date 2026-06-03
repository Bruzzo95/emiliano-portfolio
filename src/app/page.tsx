import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { ExperienceTimeline } from "@/components/sections/experience";
import { FeaturedProjects } from "@/components/sections/projects";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { Skills } from "@/components/sections/skills";
import { Background } from "@/components/ui/background";
import { LanguageProvider } from "@/lib/language-context";

export default function Home() {
  return (
    <LanguageProvider>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Metrics />
        <ExperienceTimeline />
        <FeaturedProjects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
