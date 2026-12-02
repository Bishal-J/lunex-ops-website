"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { capabilityGroups } from "@/data/static";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Capabilities = () => {
  const container = useRef<HTMLElement>(null);
  const capabilityGroupCount = String(capabilityGroups.length).padStart(2, "0");

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const label = root.querySelector(".capabilities-section-label");
      const heading = root.querySelector(".capabilities-section-heading");
      const description = root.querySelector(
        ".capabilities-section-description",
      );
      const groups = root.querySelectorAll(".capability-group");
      const groupNumbers = root.querySelectorAll(".capability-group-number");
      const groupLabels = root.querySelectorAll(".capability-group-label");
      const groupAccents = root.querySelectorAll(".capability-group-accent");
      const groupDescriptions = root.querySelectorAll(
        ".capability-group-description",
      );
      const items = root.querySelectorAll(".capability-item");
      const metadata = root.querySelector(".capabilities-metadata");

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
            groups,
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
            groupNumbers,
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
            groupLabels,
            { x: 8, opacity: 0 },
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
            groupAccents,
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
            groupDescriptions,
            { y: 15, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.15,
              ease: "power3.out",
            },
            "-=0.45",
          )
          .fromTo(
            items,
            { x: -10, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.04,
              ease: "power2.out",
            },
            "-=0.3",
          )
          .fromTo(
            metadata,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.1",
          );
      });

      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div className="capabilities-section-label flex items-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                05 / Capabilities
              </p>
            </div>
          </div>

          <div>
            <h2
              id="capabilities-heading"
              className="capabilities-section-heading max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
            >
              The capabilities behind the work.
            </h2>

            <p className="capabilities-section-description mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              From interfaces and infrastructure to product functionality and
              performance, Lunex <span className="text-primary">OPS</span>{" "}
              brings the pieces together under one roof.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-px border border-border bg-border md:grid-cols-2">
          {capabilityGroups.map((group) => (
            <article
              key={group.number}
              className="capability-group group flex min-h-80 flex-col bg-background p-6 transition-colors duration-300 hover:bg-card sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="capability-group-number font-label text-xs text-muted-foreground"
                >
                  {group.number}
                </span>

                <span className="capability-group-label font-label text-right text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {group.title}
                </span>
              </div>

              <div className="mt-10">
                <div
                  aria-hidden="true"
                  className="capability-group-accent mb-5 h-1 w-8 bg-primary transition-all duration-300 group-hover:w-14"
                />

                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
                  {group.title}
                </h3>

                <p className="capability-group-description mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                  {group.description}
                </p>
              </div>

              <div className="mt-auto grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div
                    key={item}
                    className="capability-item flex items-center gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 bg-primary"
                    />

                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="capabilities-metadata mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Frontend / Backend / Product / Experience
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            {capabilityGroupCount} disciplines
          </span>
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
