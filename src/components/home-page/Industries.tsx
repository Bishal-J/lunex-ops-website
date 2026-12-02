"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { industries } from "@/data/static";
import ScrollReveal from "../animations/ScrollReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Industries = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".industries-list",
            start: "top 80%",
            once: true,
          },
        });

        tl.fromTo(
          ".industry-item",
          {
            opacity: 0,
            y: 35,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: "power3.out",
          },
        )
          .fromTo(
            ".industry-number",
            {
              opacity: 0,
              x: -12,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              stagger: 0.15,
            },
            "-=0.65",
          )
          .fromTo(
            ".industry-indicator",
            {
              opacity: 0,
              scale: 0.7,
              rotation: -15,
            },
            {
              opacity: 1,
              scale: 1,
              rotation: 0,
              duration: 0.45,
              stagger: 0.15,
              ease: "back.out(1.7)",
            },
            "<",
          );

        // Animate the lime accent lines
        gsap.fromTo(
          ".industry-accent",
          {
            scaleX: 0,
          },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".industries-list",
              start: "top 80%",
              once: true,
            },
          },
        );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-labelledby="industries-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <ScrollReveal>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Who We Work With
              </p>
            </div>
          </ScrollReveal>

          <div>
            <ScrollReveal delay={0.1}>
              <h2
                id="industries-heading"
                className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
              >
                Digital solutions for businesses moving forward.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                We work with businesses across different industries to design
                and develop digital experiences that fit their goals, workflows,
                and customers.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Industries */}
        <div className="industries-list mt-16">
          {industries.map((industry) => (
            <article
              key={industry.number}
              className="industry-item group relative grid gap-6 overflow-hidden py-8 transition-colors duration-300 hover:bg-card sm:grid-cols-[72px_1fr_1fr_auto] sm:items-center sm:px-5"
            >
              {/* Animated Accent */}
              <span
                aria-hidden="true"
                className="industry-accent absolute left-0 top-0 h-px w-full origin-left bg-primary"
              />

              {/* Number */}
              <span
                aria-hidden="true"
                className="industry-number font-label text-xs text-muted-foreground"
              >
                {industry.number}
              </span>

              {/* Title */}
              <h3 className="text-2xl font-semibold tracking-[-0.035em] text-foreground transition-colors duration-300 sm:text-3xl lg:text-4xl">
                {industry.title}
              </h3>

              {/* Description */}
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                {industry.description}
              </p>

              {/* Decorative Indicator */}
              <div
                aria-hidden="true"
                className="industry-indicator hidden size-9 items-center justify-center border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-neutral sm:flex"
              >
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </article>
          ))}
        </div>

        {/* Metadata */}
        <ScrollReveal delay={0.15}>
          <div className="mt-5 flex items-center justify-between">
            <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Focus industries
            </span>

            <span className="font-label text-[10px] text-muted-foreground">
              {String(industries.length).padStart(2, "0")} sectors
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Industries;
