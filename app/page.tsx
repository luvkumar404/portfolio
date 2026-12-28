import { SectionReveals } from "@/components/sections/reveals";
import { Writing } from "@/components/sections/writing";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Education />
      <Experience />
      <Projects />
      <Writing />
      <Skills />
      <Contact />
      <SectionReveals />
    </main>
  );
}
