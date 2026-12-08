"use client";

import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

/**
 * Wraps a call-to-action and pulls it toward the pointer with GSAP quickTo.
 * Disabled for touch devices and reduced-motion users.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.32,
}: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
      if (!canHover.matches || prefersReducedMotion()) return;

      const xTo = gsap.quickTo(element, "x", {
        duration: 0.5,
        ease: "power3.out",
      });
      const yTo = gsap.quickTo(element, "y", {
        duration: 0.5,
        ease: "power3.out",
      });

      const onMove = (event: PointerEvent) => {
        const rect = element.getBoundingClientRect();
        const relX = event.clientX - rect.left - rect.width / 2;
        const relY = event.clientY - rect.top - rect.height / 2;
        xTo(relX * strength);
        yTo(relY * strength);
      };

      const onLeave = () => {
        gsap.to(element, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.35)",
          overwrite: "auto",
        });
      };

      element.addEventListener("pointermove", onMove);
      element.addEventListener("pointerleave", onLeave);

      return () => {
        element.removeEventListener("pointermove", onMove);
        element.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(element);
      };
    },
    { scope: ref },
  );

  return (
    <span
      ref={ref}
      className={`inline-block will-change-transform ${className}`}
    >
      {children}
    </span>
  );
}
