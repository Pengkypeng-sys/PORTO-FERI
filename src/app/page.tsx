import AboutSection from "@/components/home/AboutSection";
import CtaSection from "@/components/home/CtaSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import SkillsSection from "@/components/home/SkillsSection";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <CtaSection />
    </>
  );
}
