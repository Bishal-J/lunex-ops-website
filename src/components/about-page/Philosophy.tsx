"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Philosophy = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const label = root.querySelector(".philosophy-label");
        const heading = root.querySelector(".philosophy-heading");
        const accent = root.querySelector(".philosophy-accent");
        const statement = root.querySelector(".philosophy-statement");
        const bottomContent = root.querySelectorAll(".philosophy-bottom > *");
        const metadata = root.querySelector(".philosophy-metadata");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          label,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
        )
          .fromTo(
            heading,
            { opacity: 0, y: 45 },
            { opacity: 1, y: 0, duration: 0.9 },
            "-=0.2",
          )
          .fromTo(
            accent,
            { scaleY: 0, transformOrigin: "top" },
            { scaleY: 1, duration: 0.6, ease: "power2.out" },
            "-=0.35",
          )
          .fromTo(
            statement,
            { opacity: 0, x: 25 },
            { opacity: 1, x: 0, duration: 0.8 },
            "-=0.4",
          )
          .fromTo(
            bottomContent,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.15,
            },
            "-=0.2",
          )
          .fromTo(
            metadata,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.6 },
            "-=0.2",
          );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="border-b border-border bg-background"
      aria-labelledby="philosophy-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="philosophy-label">
            <div className="flex items-center gap-3">
              <span className="size-2 bg-primary" aria-hidden="true" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Philosophy
              </p>
            </div>
          </div>

          <div>
            <h2
              id="philosophy-heading"
              className="philosophy-heading max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-8xl"
            >
              Don&apos;t just build websites.
            </h2>

            <div className="mt-8 flex items-start gap-4 sm:gap-6">
              <span
                className="philosophy-accent mt-2 h-8 w-1 shrink-0 bg-primary sm:mt-3 sm:h-10"
                aria-hidden="true"
              />

              <p className="philosophy-statement max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-muted-foreground sm:text-3xl lg:text-4xl">
                Build digital products that solve business problems.
              </p>
            </div>
          </div>
        </div>

        <div className="philosophy-bottom mt-20 grid gap-8 border-t border-border pt-6 sm:grid-cols-2">
          <p className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Problem First / Product Second
          </p>

          <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:justify-self-end">
            Technology is a means, not the destination. Every project starts
            with understanding what needs to be solved and ends with something
            useful, measurable, and built to evolve.
          </p>
        </div>

        <div className="philosophy-metadata mt-16 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Purpose / Clarity / Impact
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            About / 03
          </span>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
