"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const AboutHero = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const label = root.querySelector(".about-hero-label");
        const heading = root.querySelector(".about-hero-heading");
        const description = root.querySelector(".about-hero-description");
        const metadata = root.querySelector(".about-hero-metadata");

        const tl = gsap.timeline({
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
            { opacity: 1, y: 0, duration: 1 },
            "-=0.25",
          )
          .fromTo(
            description,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.8 },
            "-=0.55",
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
      aria-labelledby="about-hero-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="about-hero-label">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                About
              </p>
            </div>
          </div>

          <div>
            <h1
              id="about-hero-heading"
              className="about-hero-heading max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-8xl"
            >
              A focused digital studio building products for what’s next.
            </h1>

            <p className="about-hero-description mt-8 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              We bring design and engineering together to create thoughtful
              websites and custom web applications that help businesses solve
              problems and move forward.
            </p>
          </div>
        </div>

        <div className="about-hero-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Studio / Design / Development
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            ABOUT / 01
          </span>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
