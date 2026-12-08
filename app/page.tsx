import { Bento } from "@/components/Bento";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/animations/Loader";
import { Marquee } from "@/components/Marquee";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Resume } from "@/components/Resume";
import { SiteHeader } from "@/components/SiteHeader";
import { getPortfolioContent } from "@/lib/content";

export default async function HomePage() {
  const { personalInfo, projects } = await getPortfolioContent();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-acid px-4 py-2 text-sm font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Loader
        name={personalInfo.name}
        location={personalInfo.location}
      />
      <div className="noise" aria-hidden="true" />

      <SiteHeader info={personalInfo} />

      <main id="main">
        <Hero info={personalInfo} />
        <Marquee items={personalInfo.skills} />
        <ProjectsSection projects={projects} />
        <Bento info={personalInfo} />
        <Resume
          items={personalInfo.resume}
          fileUrl={personalInfo.resumeFile}
        />
      </main>

      <Footer info={personalInfo} />
    </>
  );
}
