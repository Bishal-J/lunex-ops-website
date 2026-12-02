"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const TechnicalVisual = () => {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = container.current;

      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const select = (selector: string) => root.querySelectorAll(selector);

        const frame = root;

        const grid = select(".visual-grid");
        const lineX = select(".visual-line-x");
        const lineY = select(".visual-line-y");
        const shape = select(".visual-shape");
        const center = select(".visual-center");
        const labels = select(".visual-label");
        const status = select(".visual-status");

        // Initial states
        gsap.set(frame, {
          opacity: 0,
          scale: 0.88,
        });

        gsap.set(grid, { opacity: 0 });

        gsap.set(lineX, {
          scaleX: 0,
          transformOrigin: "center",
        });

        gsap.set(lineY, {
          scaleY: 0,
          transformOrigin: "center",
        });

        gsap.set(shape, {
          opacity: 0,
          scale: 0.65,
          rotation: -12,
        });

        gsap.set(center, {
          opacity: 0,
          scale: 0,
        });

        gsap.set(labels, {
          opacity: 0,
          y: 8,
        });

        gsap.set(status, {
          opacity: 0,
          x: 10,
        });

        // Main animation
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        tl.to(frame, {
          opacity: 1,
          scale: 1,
          duration: 0.9,
        })
          .to(
            grid,
            {
              opacity: 0.6,
              duration: 0.8,
            },
            "-=0.5",
          )
          .to(
            lineX,
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power2.inOut",
            },
            "-=0.3",
          )
          .to(
            lineY,
            {
              scaleY: 1,
              duration: 0.9,
              ease: "power2.inOut",
            },
            "<",
          )
          .to(
            shape,
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.8,
              ease: "back.out(1.7)",
            },
            "-=0.4",
          )
          .to(
            center,
            {
              opacity: 1,
              scale: 1,
              duration: 0.45,
              ease: "back.out(2)",
            },
            "-=0.3",
          )
          .to(
            labels,
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
            },
            "-=0.2",
          )
          .to(
            status,
            {
              opacity: 1,
              x: 0,
              duration: 0.5,
              stagger: 0.12,
            },
            "<",
          );

        // Subtle continuous movement after entrance
        tl.to(shape, {
          scale: 1.035,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      aria-hidden="true"
      className="visual-frame relative min-h-105 overflow-hidden border border-border bg-card lg:min-h-140"
    >
      {/* Background Grid */}
      <div
        className="visual-grid absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Corner Labels */}
      <div className="visual-label absolute left-5 top-5 font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        LN / 001
      </div>

      <div className="visual-label absolute right-5 top-5 font-label text-[10px] text-muted-foreground">
        01—08
      </div>

      <div className="visual-label absolute bottom-5 left-5 font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        System / Interface
      </div>

      <div className="visual-label absolute bottom-5 right-5 font-label text-[10px] text-muted-foreground">
        2026
      </div>

      {/* Main Interface */}
      <div className="absolute inset-10 flex items-center justify-center sm:inset-16">
        <div className="relative aspect-square w-full max-w-90 border border-foreground/20">
          {/* Primary Shape */}
          <div className="visual-shape absolute left-1/2 top-1/2 size-[45%] -translate-x-1/2 -translate-y-1/2 bg-primary" />

          {/* Interface Lines */}
          <div className="visual-line-x absolute left-0 top-1/2 h-px w-full bg-foreground/30" />

          <div className="visual-line-y absolute left-1/2 top-0 h-full w-px bg-foreground/30" />

          {/* Center Point */}
          <div className="visual-center absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 border border-neutral bg-background" />

          {/* Coordinates */}
          <div className="visual-label absolute left-3 top-3 font-label text-[9px] text-muted-foreground">
            X: 04.21
          </div>

          <div className="visual-label absolute bottom-3 right-3 font-label text-[9px] text-muted-foreground">
            Y: 08.72
          </div>
        </div>
      </div>

      {/* Technical Status */}
      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-2 font-label text-[9px] uppercase text-muted-foreground sm:flex">
        <span className="visual-status">Design</span>
        <span className="visual-status">Development</span>
        <span className="visual-status">Systems</span>
        <span className="visual-status text-foreground">
          <span className="mr-1 text-primary">●</span>
          Active
        </span>
      </div>
    </div>
  );
};

export default TechnicalVisual;
