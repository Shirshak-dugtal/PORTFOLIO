"use client";

import { useRef, useState } from "react";
import {
  ScrollTrigger,
  gsap,
  prefersReducedMotion,
  useGSAP,
} from "@/lib/gsap";

type LoaderProps = {
  name: string;
  location: string;
};

export function Loader({ name, location }: LoaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      const markReady = () => {
        document.documentElement.dataset.loaded = "true";
        window.dispatchEvent(new Event("portfolio:ready"));
      };

      if (prefersReducedMotion()) {
        markReady();
        setDone(true);
        return;
      }

      document.body.style.overflow = "hidden";

      const count = { value: 0 };
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          document.body.style.overflow = "";
          setDone(true);
          ScrollTrigger.refresh();
        },
      });

      timeline
        .from(".loader-reveal", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
        })
        .to(
          count,
          {
            value: 100,
            duration: 1.15,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(count.value),
                ).padStart(3, "0");
              }
            },
          },
          0.12,
        )
        .to(
          barRef.current,
          { scaleX: 1, duration: 1.15, ease: "power2.inOut" },
          0.12,
        )
        .to(contentRef.current, {
          opacity: 0,
          y: -24,
          duration: 0.5,
          ease: "power2.in",
        })
        .add(markReady, "-=0.05")
        .to(root, {
          yPercent: -100,
          duration: 0.95,
          ease: "power4.inOut",
        }, "-=0.1");

      return () => {
        timeline.kill();
        document.body.style.overflow = "";
      };
    },
    { scope: rootRef },
  );

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="site-loader fixed inset-0 z-[100] flex flex-col overflow-hidden bg-ink text-bone"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(216,255,62,0.09),transparent_42%)]" />
      <div
        ref={contentRef}
        className="shell relative flex h-full w-full flex-col justify-between py-8 md:py-10"
      >
        <div className="loader-reveal flex items-start justify-between gap-6">
          <span className="label text-ash">
            <span className="text-bone">{name}</span> / Portfolio
          </span>
          <span className="label text-ash">{location}</span>
        </div>

        <div className="loader-reveal flex items-end justify-between gap-8">
          <div className="pb-1">
            <p className="label text-ash">Preparing the experience</p>
            <div className="mt-5 h-px w-[42vw] max-w-sm overflow-hidden bg-bone/15">
              <div
                ref={barRef}
                className="h-full origin-left scale-x-0 bg-acid"
              />
            </div>
          </div>
          <span
            ref={counterRef}
            className="font-mono text-[clamp(3.25rem,9vw,7rem)] leading-none tracking-[-0.08em] tabular-nums"
          >
            000
          </span>
        </div>
      </div>
    </div>
  );
}
