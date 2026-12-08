"use client";

import { useRef } from "react";
import { Asterisk } from "@/components/icons";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

export function Marquee({ items }: { items: string[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;

      const tween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });

      const root = rootRef.current;
      const slowDown = () =>
        gsap.to(tween, { timeScale: 0.25, duration: 0.5, overwrite: true });
      const speedUp = () =>
        gsap.to(tween, { timeScale: 1, duration: 0.5, overwrite: true });

      root?.addEventListener("pointerenter", slowDown);
      root?.addEventListener("pointerleave", speedUp);

      return () => {
        tween.kill();
        root?.removeEventListener("pointerenter", slowDown);
        root?.removeEventListener("pointerleave", speedUp);
      };
    },
    { scope: rootRef },
  );

  const group = (ariaHidden: boolean) => (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex shrink-0 items-center gap-6 pr-6 md:gap-10 md:pr-10"
        >
          <span className="whitespace-nowrap text-lg font-medium tracking-[-0.02em] text-bone/85 md:text-2xl">
            {item}
          </span>
          <Asterisk size={18} className="text-acid/80" />
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className="relative overflow-hidden border-y border-line py-5 md:py-7"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent md:w-32" />
      <div ref={trackRef} className="flex w-max will-change-transform">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
