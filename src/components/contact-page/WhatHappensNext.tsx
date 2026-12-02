"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/data/static";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WhatHappensNext = () => {
  const container = useRef<HTMLElement>(null);
  const stepCount = String(steps.length).padStart(2, "0");

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const label = root.querySelector(".what-happens-next-label");
      const heading = root.querySelector(".what-happens-next-heading");
      const description = root.querySelector(".what-happens-next-description");
      const cards = root.querySelectorAll(".next-step-card");
      const numbers = root.querySelectorAll(".next-step-number");
      const indicators = root.querySelectorAll(".next-step-indicator");
      const accents = root.querySelectorAll(".next-step-accent");
      const bottomNote = root.querySelector(".what-happens-next-note");
      const metadata = root.querySelector(".what-happens-next-metadata");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 75%",
            once: true,
          },
        });

        tl.fromTo(
          label,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        )
          .fromTo(
            heading,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
            "-=0.3",
          )
          .fromTo(
            description,
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
            "-=0.55",
          )
          .fromTo(
            cards,
            { y: 35, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.15",
          )
          .fromTo(
            numbers,
            { x: -8, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.15,
              ease: "power2.out",
            },
            "<",
          )
          .fromTo(
            indicators,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.4,
              stagger: 0.15,
              ease: "back.out(1.7)",
            },
            "<",
          )
          .fromTo(
            accents,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.55,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.5",
          )
          .fromTo(
            bottomNote,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" },
            "-=0.1",
          )
          .fromTo(
            metadata,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.3",
          );
      });

      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      className="border-b border-border bg-background"
      aria-labelledby="what-happens-next-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div className="what-happens-next-label flex items-center gap-3">
              <span className="size-2 bg-primary" aria-hidden="true" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                What Happens Next
              </p>
            </div>
          </div>

          <div>
            <h2
              id="what-happens-next-heading"
              className="what-happens-next-heading max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
            >
              A simple path forward.
            </h2>

            <p className="what-happens-next-description mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              No unnecessary process. Just a clear conversation about what
              you&apos;re trying to build and what it will take to get there.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="next-step-card group flex min-h-70 flex-col bg-background p-6 transition-colors duration-300 hover:bg-card sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span
                  className="next-step-number font-label text-[10px] text-muted-foreground"
                  aria-hidden="true"
                >
                  {step.number}
                </span>

                <span
                  className="next-step-indicator size-2 bg-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-auto">
                <div
                  className="next-step-accent mb-6 h-1 w-8 bg-primary transition-all duration-300 group-hover:w-14"
                  aria-hidden="true"
                />

                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="what-happens-next-note mt-10 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Review → Conversation → Scope
          </p>

          <p className="text-xs text-muted-foreground">
            The goal is clarity before development begins.
          </p>
        </div>

        <div className="what-happens-next-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Discovery / Requirements / Scope
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            Contact / 03 · {stepCount} Steps
          </span>
        </div>
      </div>
    </section>
  );
};

export default WhatHappensNext;
