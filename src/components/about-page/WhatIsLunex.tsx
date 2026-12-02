"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const WhatIsLunex = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const label = root.querySelector(".what-is-lunex-label");
        const heading = root.querySelector(".what-is-lunex-heading");
        const articles = root.querySelectorAll(".what-is-lunex-article");
        const closing = root.querySelector(".what-is-lunex-closing");
        const metadata = root.querySelector(".what-is-lunex-metadata");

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
            { opacity: 0, y: 35 },
            { opacity: 1, y: 0, duration: 0.8 },
            "-=0.25",
          )
          .fromTo(
            articles,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.14,
            },
            "-=0.3",
          )
          .fromTo(
            closing,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.7 },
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
      aria-labelledby="what-is-lunex-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="what-is-lunex-label">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                What is Lunex <span className="text-primary">OPS</span>?
              </p>
            </div>
          </div>

          <div>
            <h2
              id="what-is-lunex-heading"
              className="what-is-lunex-heading max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl"
            >
              Lunex <span className="text-primary">OPS</span> is a small,
              independent digital development studio focused on building
              websites and web applications that solve real business problems.
            </h2>

            <div className="mt-12 grid gap-10 border-t border-border pt-10 sm:grid-cols-2">
              <article className="what-is-lunex-article">
                <h3 className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Why we exist
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Too many digital products are built around templates,
                  unnecessary complexity, or technology for its own sake. Lunex
                  OPS takes a more thoughtful approach: understand the problem
                  first, then build what actually makes sense.
                </p>
              </article>

              <article className="what-is-lunex-article">
                <h3 className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  What we build
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  From high-performance marketing websites to custom
                  applications, internal tools, and digital platforms, Lunex{" "}
                  <span className="text-primary">OPS</span> combines design and
                  engineering to create products built around how businesses
                  work.
                </p>
              </article>

              <article className="what-is-lunex-article">
                <h3 className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Who we work with
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  We work with ambitious businesses, startups, and teams that
                  need a technical partner to turn an idea, problem, or
                  opportunity into a useful digital product.
                </p>
              </article>

              <article className="what-is-lunex-article">
                <h3 className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  How we&apos;re growing
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Lunex <span className="text-primary">OPS</span> is starting
                  small and intentionally. Our hands-on approach keeps every
                  project focused, with a long-term goal of becoming a remotely
                  operated studio that brings together great people, design, and
                  engineering.
                </p>
              </article>
            </div>

            <div className="what-is-lunex-closing mt-16 border-t border-border pt-8">
              <p className="max-w-3xl text-xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-2xl">
                Small by design.{" "}
                <span className="text-muted-foreground">
                  Focused on doing serious work well.
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="what-is-lunex-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Independent / Remote / Digital
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            About / 02
          </span>
        </div>
      </div>
    </section>
  );
};

export default WhatIsLunex;
