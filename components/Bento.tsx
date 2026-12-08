"use client";

import { useRef } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { ArrowUpRight, Asterisk, MapPin } from "@/components/icons";
import { SocialLinks } from "@/components/SocialLinks";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import type { PersonalInfo } from "@/lib/types";

export function Bento({ info }: { info: PersonalInfo }) {
  const asteriskRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion() || !asteriskRef.current) return;

    const tween = gsap.to(asteriskRef.current, {
      rotation: 360,
      duration: 24,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });

    return () => tween.kill();
  }, []);

  return (
    <section id="about" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="shell">
        <Reveal className="flex flex-col gap-8 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-ash">02 — About</p>
            <h2 className="display mt-5 text-[clamp(2.75rem,6.5vw,6.5rem)]">
              A practice built on{" "}
              <span className="text-outline">craft.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ash md:pb-2">
            Design and engineering aren't separate steps here. They're the same
            conversation, held from the first sketch to the final deploy.
          </p>
        </Reveal>

        <Reveal
          className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-6"
          stagger={0.09}
          y={34}
        >
          <article className="bento md:col-span-6">
            <div className="flex items-start justify-between gap-6">
              <p className="label text-ash">01 / About</p>
              <span ref={asteriskRef} className="block text-acid">
                <Asterisk size={22} />
              </span>
            </div>

            <div className="mt-14 md:mt-20">
              <h3 className="max-w-[15ch] text-3xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-4xl lg:text-[2.75rem]">
                {info.headline}
              </h3>
              <p className="mt-6 max-w-[52ch] text-sm leading-[1.75] text-ash sm:text-[15px]">
                {info.bio}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5">
              <span className="label flex items-center gap-2 text-ash">
                <MapPin size={12} />
                {info.location}
              </span>
              <span className="hidden h-3 w-px bg-line sm:block" />
              <span className="label text-ash">{info.role}</span>
            </div>
          </article>

          <article className="bento md:col-span-3">
            <div className="flex items-center justify-between">
              <p className="label text-ash">02 / Toolkit</p>
              <span className="label text-ash/40">
                {String(info.skills.length).padStart(2, "0")}
              </span>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
              {info.skills.map((skill, skillIndex) => (
                <li
                  key={skill}
                  className="group flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-b-0"
                >
                  <span className="text-[13px] text-bone/80 transition-colors duration-300 group-hover:text-acid">
                    {skill}
                  </span>
                  <span className="font-mono text-[9px] text-ash/40">
                    {String(skillIndex + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bento flex flex-col justify-between md:col-span-3">
            <div className="flex items-center justify-between gap-4">
              <p className="label text-ash">03 / Contact</p>
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-acid">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-50" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-acid" />
                </span>
                Open
              </span>
            </div>

            <div className="mt-10">
              <p className="text-sm text-ash">{info.availability}</p>
              <a
                href={`mailto:${info.email}`}
                className="group mt-3 flex items-center justify-between gap-4 border-b border-line pb-4 text-lg tracking-[-0.03em] transition-colors hover:text-acid sm:text-xl"
              >
                <span className="truncate">{info.email}</span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                  <ArrowUpRight size={14} />
                </span>
              </a>

              <div className="mt-5 flex items-center gap-2 label text-ash">
                <MapPin size={12} />
                {info.location}
              </div>
            </div>

            <div className="mt-8 border-t border-line pt-5">
              <SocialLinks links={info.socials} />
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
