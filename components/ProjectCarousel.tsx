"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
} from "@/components/icons";
import {
  Draggable,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/lib/gsap";
import type { Project } from "@/lib/types";

const pad = (value: number) => String(value).padStart(2, "0");

const readX = (element: HTMLElement) =>
  Number(gsap.getProperty(element, "x")) || 0;

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const draggableRef = useRef<ReturnType<typeof Draggable.create>[number] | null>(
    null,
  );

  const stepRef = useRef(1);
  const maxXRef = useRef(0);
  const maxIndexRef = useRef(0);
  const indexRef = useRef(0);

  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const syncProgress = () => {
    const track = trackRef.current;
    if (!track) return;

    const ratio =
      maxXRef.current <= 0
        ? 1
        : gsap.utils.clamp(0, 1, -readX(track) / maxXRef.current);

    if (progressRef.current) {
      gsap.set(progressRef.current, {
        scaleX: Math.max(0.05, ratio),
      });
    }
  };

  const syncIndex = () => {
    const track = trackRef.current;
    if (!track) return;

    const next =
      maxXRef.current <= 0
        ? 0
        : gsap.utils.clamp(
            0,
            maxIndexRef.current,
            Math.round(-readX(track) / Math.max(1, stepRef.current)),
          );

    indexRef.current = next;
    setIndex(next);
    syncProgress();
  };

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;

    const clamped = gsap.utils.clamp(0, maxIndexRef.current, target);
    const x = -Math.min(maxXRef.current, clamped * stepRef.current);

    indexRef.current = clamped;
    setIndex(clamped);

    gsap.to(track, {
      x,
      duration: prefersReducedMotion() ? 0 : 0.9,
      ease: "power3.out",
      overwrite: true,
      onUpdate: syncProgress,
      onComplete: () => {
        draggableRef.current?.update();
        syncProgress();
      },
    });
  };

  useGSAP(
    () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const measure = () => {
        const firstCard = track.firstElementChild as HTMLElement | null;
        const gap =
          parseFloat(
            getComputedStyle(track).columnGap ||
              getComputedStyle(track).gap ||
              "0",
          ) || 0;

        stepRef.current = Math.max(
          1,
          (firstCard?.getBoundingClientRect().width ?? 0) + gap,
        );
        maxXRef.current = Math.max(
          0,
          track.scrollWidth - viewport.clientWidth,
        );
        maxIndexRef.current = Math.ceil(maxXRef.current / stepRef.current);
        setMaxIndex(maxIndexRef.current);
      };

      measure();

      const draggable = Draggable.create(track, {
        type: "x",
        bounds: { minX: -maxXRef.current, maxX: 0 },
        inertia: !prefersReducedMotion(),
        edgeResistance: 0.9,
        dragResistance: 0.06,
        allowNativeTouchScrolling: true,
        dragClickables: true,
        snap: {
          x: (value: number) =>
            gsap.utils.clamp(
              -maxXRef.current,
              0,
              Math.round(value / Math.max(1, stepRef.current)) *
                stepRef.current,
            ),
        },
        onPress: () => gsap.killTweensOf(track),
        onDrag: syncProgress,
        onThrowUpdate: syncProgress,
        onDragEnd: syncIndex,
        onThrowComplete: syncIndex,
      })[0];

      draggableRef.current = draggable;

      const onResize = () => {
        measure();
        draggable.applyBounds({ minX: -maxXRef.current, maxX: 0 });
        const clamped = Math.min(indexRef.current, maxIndexRef.current);
        goTo(clamped);
      };

      const resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(viewport);

      return () => {
        resizeObserver.disconnect();
        draggable.kill();
        draggableRef.current = null;
      };
    },
    { scope: viewportRef },
  );

  const stopDrag = (event: PointerEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
  };

  if (projects.length === 0) {
    return (
      <p className="mt-16 text-sm text-ash">
        New work is on the way. Check back soon.
      </p>
    );
  }

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
    >
      <div
        ref={viewportRef}
        className="mt-10 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing md:mt-14"
      >
        <div ref={trackRef} className="flex w-max gap-4 md:gap-5">
          {projects.map((project, projectIndex) => (
            <article
              key={project.slug}
              className="group w-[84vw] shrink-0 sm:w-[62vw] lg:w-[44vw] xl:w-[38rem]"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] border border-line bg-ink-raised">
                {project.thumbnail ? (
                  <Image
                    src={project.thumbnail}
                    alt={`${project.title} project cover`}
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 1024px) 62vw, 44vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    draggable={false}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(216,255,62,0.18),transparent_55%)]" />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-transparent opacity-90" />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  {project.featured ? (
                    <span className="rounded-full bg-acid px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-ink">
                      Featured
                    </span>
                  ) : null}
                  <span className="rounded-full border border-bone/15 bg-ink/50 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-bone/80 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>

                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${project.title} on GitHub`}
                      onPointerDown={stopDrag}
                      className="grid size-10 place-items-center rounded-full border border-bone/20 bg-ink/45 text-bone backdrop-blur-md transition-colors hover:border-bone hover:bg-bone hover:text-ink"
                    >
                      <Github size={15} />
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`Visit ${project.title}`}
                      onPointerDown={stopDrag}
                      className="grid size-11 place-items-center rounded-full bg-acid text-ink transition-colors hover:bg-bone"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-ash/60">
                      {pad(projectIndex + 1)}
                    </span>
                    <h3 className="truncate text-xl font-medium tracking-[-0.03em] sm:text-2xl">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          onPointerDown={stopDrag}
                          className="transition-colors hover:text-acid"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-ash">
                    {project.description}
                  </p>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.techStack.map((technology, index) => (
                  <li
                    key={`${technology}-${index}`}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ash"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-6 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            disabled={index <= 0}
            aria-label="Previous project"
            className="grid size-10 place-items-center rounded-full border border-line text-bone transition-all duration-300 hover:border-bone/50 hover:bg-bone hover:text-ink disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={index >= maxIndex}
            aria-label="Next project"
            className="grid size-10 place-items-center rounded-full border border-line text-bone transition-all duration-300 hover:border-bone/50 hover:bg-bone hover:text-ink disabled:pointer-events-none disabled:opacity-30"
          >
            <ArrowRight size={15} />
          </button>
        </div>

        <p className="label hidden items-center gap-2 text-ash/60 sm:flex">
          <span className="inline-block h-px w-6 bg-ash/40" />
          Drag to explore
        </p>

        <div className="flex items-center gap-4">
          <span className="label text-ash">
            {pad(projects.length)} projects
          </span>
          <div
            className="h-px w-24 overflow-hidden bg-line sm:w-36"
            aria-hidden="true"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-[0.05] bg-acid"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
