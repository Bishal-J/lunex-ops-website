"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { principles } from "@/data/static";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HowWeThink = () => {
  const container = useRef<HTMLElement>(null);
  const principleCount = String(principles.length).padStart(2, "0");

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const label = root.querySelector(".how-we-think-label");
      const heading = root.querySelector(".how-we-think-heading");
      const description = root.querySelector(".how-we-think-description");
      const cards = root.querySelectorAll(".principle-card");
      const cardNumbers = root.querySelectorAll(".principle-number");
      const cardAccents = root.querySelectorAll(".principle-accent");
      const closing = root.querySelector(".how-we-think-closing");
      const metadata = root.querySelector(".how-we-think-metadata");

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
            "-=0.2",
          )
          .fromTo(
            cardNumbers,
            { x: -10, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.15,
              ease: "power2.out",
            },
            "<",
          )
          .fromTo(
            cardAccents,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.6,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.55",
          )
          .fromTo(
            closing,
            { y: 25, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
            "-=0.15",
          )
          .fromTo(
            metadata,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.35",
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
      aria-labelledby="how-we-think-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div className="how-we-think-label flex items-center gap-3">
              <span className="size-2 bg-primary" aria-hidden="true" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                How We Think
              </p>
            </div>
          </div>

          <div>
            <h2
              id="how-we-think-heading"
              className="how-we-think-heading max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
            >
              Outcomes over technology.
            </h2>

            <p className="how-we-think-description mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              The tools change. The goal doesn&apos;t. We focus on creating
              useful digital products that move businesses forward.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-3">
          {principles.map((principle) => (
            <article
              key={principle.number}
              className="principle-card group flex min-h-75 flex-col bg-background p-6 transition-colors duration-300 hover:bg-card sm:p-8"
            >
              <span
                className="principle-number font-label text-[10px] text-muted-foreground"
                aria-hidden="true"
              >
                {principle.number}
              </span>

              <div className="mt-auto">
                <div
                  className="principle-accent mb-6 h-1 w-8 bg-primary transition-all duration-300 group-hover:w-14"
                  aria-hidden="true"
                />

                <h3 className="max-w-xs text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-3xl">
                  {principle.title}
                </h3>

                <p className="mt-4 text-lg font-medium leading-tight text-muted-foreground sm:text-xl">
                  {principle.statement}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="how-we-think-closing mt-16 border-t border-border pt-8">
          <p className="max-w-4xl text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
            Good technology supports the solution.{" "}
            <span className="text-muted-foreground">
              It shouldn&apos;t become the solution.
            </span>
          </p>
        </div>

        <div className="how-we-think-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Outcome / Purpose / Evolution
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            About / 04 · {principleCount} Principles
          </span>
        </div>
      </div>
    </section>
  );
};

export default HowWeThink;
