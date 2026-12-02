"use client";

import { useRef } from "react";
import { capabilities } from "@/data/static";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import ScrollReveal from "../animations/ScrollReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WhyLunex = () => {
  const container = useRef<HTMLElement>(null);
  const capabilityCount = String(capabilities.length).padStart(2, "0");

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        // Technical panel entrance
        const panelTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".why-lunex-panel",
            start: "top 82%",
            once: true,
          },
        });

        panelTimeline
          .fromTo(
            ".why-lunex-panel",
            {
              opacity: 0,
              x: 35,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: "power3.out",
            },
          )
          .fromTo(
            ".why-lunex-panel-header",
            {
              opacity: 0,
              y: 10,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "-=0.35",
          )
          .fromTo(
            ".capability-item",
            {
              opacity: 0,
              y: 18,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.1",
          )
          .fromTo(
            ".why-lunex-panel-footer",
            {
              opacity: 0,
              y: 8,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              ease: "power2.out",
            },
            "-=0.15",
          );

        // Bottom statement reveal
        gsap.fromTo(
          ".why-lunex-statement",
          {
            opacity: 0,
            y: 30,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".why-lunex-statement",
              start: "top 88%",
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
      aria-labelledby="why-lunex-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-24">
          {/* Message */}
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
                id="why-lunex-heading"
                className="mt-8 max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
              >
                Engineering that supports the experience.
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Strong digital products bring thoughtful interfaces and
                dependable technology together.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">
                From responsive interfaces and integrations to authentication,
                payments, and data-driven systems, Lunex{" "}
                <span className="text-primary">OPS</span> helps turn complex
                requirements into clear, usable digital experiences.
              </p>
            </ScrollReveal>
          </div>

          {/* Technical System */}
          <div className="why-lunex-panel border border-border bg-card">
            {/* Header */}
            <div className="why-lunex-panel-header flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Engineering capabilities
              </span>

              <span className="font-label text-[10px] text-muted-foreground">
                {capabilityCount} / {capabilityCount}
              </span>
            </div>

            {/* Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {capabilities.map((capability, index) => (
                <div
                  key={capability}
                  className={`capability-item group flex min-h-16 items-center justify-between border-b border-border px-5 py-4 transition-colors duration-200 hover:bg-muted ${
                    index % 2 === 0 ? "sm:border-r" : ""
                  } ${
                    index === capabilities.length - 1
                      ? "sm:col-span-2 sm:border-r-0"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="font-label text-[10px] text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-medium text-foreground">
                      {capability}
                    </span>
                  </div>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>
              ))}
            </div>

            {/* System Footer */}
            <div className="why-lunex-panel-footer flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-label text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                Infrastructure / Interface / Performance
              </span>

              <span className="flex items-center gap-2 font-label text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                <span aria-hidden="true" className="size-1.5 bg-primary" />
                Built with intention
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 border-t border-border pt-6">
          <p className="why-lunex-statement max-w-4xl text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
            The technology works behind the scenes.{" "}
            <span className="text-muted-foreground">
              The experience remains clear and simple.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyLunex;
