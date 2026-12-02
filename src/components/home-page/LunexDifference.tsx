"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { features } from "@/data/static";
import ScrollReveal from "../animations/ScrollReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LunexDifference = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const list = root.querySelector(".difference-list");
        const items = root.querySelectorAll(".difference-item");
        const accents = root.querySelectorAll(".difference-accent");
        const numbers = root.querySelectorAll(".difference-number");

        if (!list || !items.length) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: list,
            start: "top 78%",
            once: true,
          },
        });

        tl.fromTo(
          items,
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.16,
            ease: "power3.out",
          },
        )
          .fromTo(
            accents,
            {
              scaleX: 0,
              transformOrigin: "left",
            },
            {
              scaleX: 1,
              duration: 0.45,
              stagger: 0.16,
              ease: "power2.out",
            },
            "-=0.6",
          )
          .fromTo(
            numbers,
            {
              opacity: 0,
              x: -12,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.4,
              stagger: 0.16,
              ease: "power2.out",
            },
            "<",
          );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-labelledby="difference-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Intro */}
          <div>
            <ScrollReveal>
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="size-2 bg-primary" />

                <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Why Lunex <span className="text-primary">OPS</span>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2
                id="difference-heading"
                className="mt-8 max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
              >
                Thoughtful design. Solid engineering. Built for your goals.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                We bring design and development together to build digital
                products that align with your business, support your users, and
                provide a foundation for what comes next.
              </p>
            </ScrollReveal>
          </div>

          {/* Features */}
          <div className="difference-list">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="difference-item group relative grid gap-6 py-7 sm:grid-cols-[56px_1fr_auto] sm:items-start"
              >
                {/* Animated Accent */}
                <span
                  aria-hidden="true"
                  className="difference-accent absolute left-0 top-0 h-px w-full bg-primary"
                />

                {/* Number */}
                <span
                  aria-hidden="true"
                  className="difference-number font-label text-xs text-muted-foreground"
                >
                  {feature.number}
                </span>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors duration-300">
                    {feature.title}
                  </h3>

                  <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Metadata */}
        <ScrollReveal delay={0.15}>
          <div className="mt-5 flex items-center justify-between">
            <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Design / Engineering / Development
            </span>

            <span className="font-label text-[10px] text-muted-foreground">
              {String(features.length).padStart(2, "0")} principles
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default LunexDifference;
