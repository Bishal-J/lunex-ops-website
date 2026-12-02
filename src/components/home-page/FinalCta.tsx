"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FinalCta = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: ".final-cta-panel",
            start: "top 75%",
            once: true,
          },
        });

        tl.fromTo(
          ".final-cta-grid",
          {
            opacity: 0,
            scale: 1.08,
          },
          {
            opacity: 0.4,
            scale: 1,
            duration: 1.4,
            ease: "power2.out",
          },
        )
          .fromTo(
            ".final-cta-accent",
            {
              scaleY: 0,
            },
            {
              scaleY: 1,
              duration: 0.9,
              ease: "power3.out",
            },
            "-=1",
          )
          .fromTo(
            ".final-cta-label",
            {
              opacity: 0,
              y: 15,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out",
            },
            "-=0.6",
          )
          .fromTo(
            ".final-cta-heading",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.3",
          )
          .fromTo(
            ".final-cta-copy",
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
            },
            "-=0.45",
          )
          .fromTo(
            ".final-cta-actions",
            {
              opacity: 0,
              y: 20,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: "power3.out",
            },
            "-=0.35",
          )
          .fromTo(
            ".final-cta-metadata",
            {
              opacity: 0,
              y: 8,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.1",
          );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      aria-labelledby="final-cta-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="final-cta-panel relative overflow-hidden border-x border-border py-24 sm:py-32 lg:py-40">
          {/* Technical Grid */}
          <div
            aria-hidden="true"
            className="final-cta-grid pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          {/* Accent */}
          <div
            aria-hidden="true"
            className="final-cta-accent absolute left-0 top-0 h-full w-1 origin-top bg-primary"
          />

          <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-10">
            {/* Label */}
            <div className="final-cta-label flex items-center justify-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Start Something
              </p>

              <span aria-hidden="true" className="size-2 bg-primary" />
            </div>

            {/* Heading */}
            <h2
              id="final-cta-heading"
              className="final-cta-heading mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-8xl"
            >
              Have something worth building?
            </h2>

            {/* Copy */}
            <p className="final-cta-copy mx-auto mt-8 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Whether you have a new idea, an existing product, or a problem to
              solve, let&apos;s explore how we can move it forward.
            </p>

            {/* Actions */}
            <div className="final-cta-actions mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-neutral transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Start a Project
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/work"
                className="group inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                View Our Work
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>

          {/* Technical Metadata */}
          <div className="final-cta-metadata absolute bottom-5 left-6 hidden font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:block">
            Lunex <span className="text-primary">OPS</span> / Project Intake
          </div>

          <div className="final-cta-metadata absolute bottom-5 right-6 hidden font-label text-[10px] text-muted-foreground sm:block">
            CONTACT / 08
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
