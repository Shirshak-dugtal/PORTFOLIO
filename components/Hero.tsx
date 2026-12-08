"use client";

import { useRef } from "react";
import { Magnetic } from "@/components/animations/Magnetic";
import { ArrowUpRight, Asterisk } from "@/components/icons";
import { RotatingBadge } from "@/components/RotatingBadge";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { PersonalInfo } from "@/lib/types";

export function Hero({ info }: { info: PersonalInfo }) {
  const rootRef = useRef<HTMLElement>(null);

  const nameParts = info.name.trim().split(/\s+/);
  const firstName = nameParts[0] ?? info.name;
  const lastName = nameParts.slice(1).join(" ") || null;

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (prefersReducedMotion()) {
        gsap.set([".hero-fade", ".hero-line", ".hero-bottom", ".hero-orbit"], {
          opacity: 1,
          yPercent: 0,
          clearProps: "transform",
        });
        return;
      }

      const intro = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      intro
        .from(
          ".hero-orbit",
          { scale: 0.84, opacity: 0, duration: 1.5, ease: "power3.out" },
          0,
        )
        .from(
          ".hero-fade",
          { y: 20, opacity: 0, duration: 0.8, stagger: 0.08 },
          0.15,
        )
        .from(
          ".hero-line",
          {
            yPercent: 118,
            rotate: 2.5,
            duration: 1.25,
            ease: "power4.out",
            stagger: 0.1,
          },
          0.35,
        )
        .from(
          ".hero-bottom",
          { y: 28, opacity: 0, duration: 0.9 },
          "-=0.75",
        );

      const play = () => intro.play();

      if (document.documentElement.dataset.loaded === "true") {
        play();
      } else {
        window.addEventListener("portfolio:ready", play, { once: true });
      }

      return () => {
        window.removeEventListener("portfolio:ready", play);
        intro.kill();
      };
    },
    { scope: rootRef },
  );

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const scrollTrigger = {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          };

          gsap.to(".hero-glow", {
            yPercent: 36,
            ease: "none",
            scrollTrigger,
          });

          gsap.to(".hero-orbit", {
            yPercent: 20,
            scale: 1.04,
            ease: "none",
            scrollTrigger: { ...scrollTrigger, scrub: 1.4 },
          });

          gsap.to(".hero-heading", {
            yPercent: -10,
            opacity: 0.35,
            ease: "none",
            scrollTrigger,
          });
        },
      );

      return () => media.revert();
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative min-h-svh overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(241,239,233,0.055) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="hero-glow pointer-events-none absolute -right-[24vw] -top-[18vw] z-0 size-[62vw] rounded-full bg-[radial-gradient(circle,rgba(216,255,62,0.12),rgba(216,255,62,0.02)_46%,transparent_70%)]" />

      <div
        aria-hidden="true"
        className="hero-orbit absolute -right-[24vw] top-[10vh] z-0 size-[64vw] rounded-full border border-bone/[0.07] md:-right-[13vw] md:top-[5vh] md:size-[48vw]"
      >
        <div className="absolute inset-[13%] rounded-full border border-dashed border-bone/[0.06]" />
        <div className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid shadow-[0_0_28px_6px_rgba(216,255,62,0.28)]" />
      </div>

      <div className="shell relative z-10 flex min-h-svh flex-col justify-between pb-8 pt-28 md:pb-12 md:pt-32">
        <div className="hero-fade flex items-start justify-between gap-6">
          <p className="label flex items-center gap-2.5 text-ash">
            <span className="size-1.5 rounded-full bg-acid" />
            {info.role}
          </p>
          <p className="label hidden text-ash sm:block">{info.location}</p>
        </div>

        <div className="hero-heading relative z-10 mt-10 md:mt-4">
          <h1
            aria-label={info.name}
            className="display text-[clamp(4.5rem,23vw,21rem)]"
          >
            <span className="block overflow-hidden pb-[0.055em]">
              <span className="hero-line block">{firstName}</span>
            </span>
            {lastName ? (
              <span className="flex items-start gap-[1.5vw] overflow-hidden pb-[0.055em]">
                <span className="hero-line block text-outline">{lastName}</span>
                <span className="hero-line mt-[1.4vw] block text-acid">
                  <Asterisk
                    size={64}
                    className="size-[clamp(2rem,5vw,5rem)]"
                    strokeWidth={1}
                  />
                </span>
              </span>
            ) : null}
          </h1>
        </div>

        <div className="hero-bottom mt-14 grid gap-8 border-t border-line pt-7 md:mt-16 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="max-w-[36ch] text-balance text-xl leading-[1.25] tracking-[-0.025em] text-bone sm:text-2xl md:text-[clamp(1.5rem,2.2vw,2.1rem)]">
              {info.headline}
            </p>
          </div>

          <div className="flex items-center justify-between gap-6 md:col-span-6 md:justify-end">
            <Magnetic strength={0.25}>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-bone py-2.5 pl-5 pr-2.5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-acid"
              >
                See selected work
                <span className="grid size-7 place-items-center rounded-full bg-ink text-bone transition-transform duration-500 ease-out group-hover:rotate-45">
                  <ArrowUpRight size={13} />
                </span>
              </a>
            </Magnetic>

            <RotatingBadge text={info.availability} />
          </div>
        </div>
      </div>
    </section>
  );
}
