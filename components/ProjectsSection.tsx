import { Reveal } from "@/components/animations/Reveal";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import type { Project } from "@/lib/types";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  return (
    <section id="work" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-ash">01 — Selected work</p>
            <h2 className="display mt-5 text-[clamp(3rem,7.5vw,7.5rem)]">
              Selected{" "}
              <span className="text-outline">work.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ash md:pb-2">
            A selection of recent partnerships across product, brand and the
            web — built with care, measured in feel.
          </p>
        </Reveal>

        <Reveal className="mt-0">
          <ProjectCarousel projects={projects} />
        </Reveal>
      </div>
    </section>
  );
}
