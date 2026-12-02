"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const ContactHero = () => {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const label = root.querySelector(".contact-hero-label");
        const heading = root.querySelector(".contact-hero-heading");
        const description = root.querySelector(".contact-hero-description");
        const metadata = root.querySelector(".contact-hero-metadata");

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
      className="border-b border-border bg-background"
      aria-labelledby="contact-hero-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="contact-hero-label">
            <div className="flex items-center gap-3">
              <span className="size-2 bg-primary" aria-hidden="true" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Contact
              </p>
            </div>
          </div>

          <div>
            <h1
              id="contact-hero-heading"
              className="contact-hero-heading max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-8xl"
            >
              Let&apos;s build something useful.
            </h1>

            <p className="contact-hero-description mt-8 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Tell us about your project, idea, or problem. We&apos;ll review
              the details and get back to you with the next steps.
            </p>
          </div>
        </div>

        <div className="contact-hero-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Project / Idea / Problem
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            Contact / 01
          </span>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
