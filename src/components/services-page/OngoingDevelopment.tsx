"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { developmentServices } from "@/data/static";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OngoingDevelopment = () => {
  const container = useRef<HTMLElement>(null);
  const developmentServiceCount = String(developmentServices.length).padStart(
    2,
    "0",
  );

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const label = root.querySelector(".ongoing-development-label");
      const heading = root.querySelector(".ongoing-development-heading");
      const description = root.querySelector(
        ".ongoing-development-description",
      );
      const cards = root.querySelectorAll(".development-service-card");
      const cardNumbers = root.querySelectorAll(".development-service-number");
      const cardIcons = root.querySelectorAll(".development-service-icon");
      const cardAccents = root.querySelectorAll(".development-service-accent");
      const statementLabel = root.querySelector(".development-statement-label");
      const statement = root.querySelector(".development-statement");
      const metadata = root.querySelector(".ongoing-development-metadata");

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
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.1,
              ease: "power3.out",
            },
            "-=0.15",
          )
          .fromTo(
            cardNumbers,
            { x: -8, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.1,
              ease: "power2.out",
            },
            "<",
          )
          .fromTo(
            cardIcons,
            { x: -8, y: 8, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.1,
              ease: "power2.out",
            },
            "<",
          )
          .fromTo(
            cardAccents,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              stagger: 0.1,
              ease: "back.out(1.7)",
            },
            "<",
          )
          .fromTo(
            statementLabel,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.1",
          )
          .fromTo(
            statement,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
            "-=0.3",
          )
          .fromTo(
            metadata,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.2",
          );
      });

      return () => mm.revert();
    },
    { scope: container },
  );

  return (
    <section
      ref={container}
      id="ongoing-development"
      aria-labelledby="ongoing-development-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <div className="ongoing-development-label flex items-center gap-3">
              <span aria-hidden="true" className="size-2 bg-primary" />

              <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                04 / Ongoing Development
              </p>
            </div>
          </div>

          <div>
            <h2
              id="ongoing-development-heading"
              className="ongoing-development-heading max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
            >
              Launch isn&apos;t the finish line.
            </h2>

            <p className="ongoing-development-description mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Your product should keep improving after launch. Lunex{" "}
              <span className="text-primary">OPS</span> provides ongoing
              development, technical support, and thoughtful improvements as
              your business evolves.
            </p>
          </div>
        </div>

        <div className="mt-16 border-y border-border">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {developmentServices.map((service, index) => (
              <article
                key={service}
                className={`development-service-card group flex min-h-36 flex-col justify-between border-b border-border p-5 transition-colors duration-300 hover:bg-card ${
                  index % 4 !== 3 ? "lg:border-r" : ""
                } ${index % 2 === 0 ? "sm:border-r lg:border-r" : ""} ${
                  index >= developmentServices.length - 4 ? "lg:border-b-0" : ""
                } ${
                  index >= developmentServices.length - 2 ? "sm:border-b-0" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    aria-hidden="true"
                    className="development-service-number font-label text-[10px] text-muted-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ArrowUpRight
                    aria-hidden="true"
                    className="development-service-icon size-3.5 text-muted-foreground transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>

                <div className="mt-8">
                  <span
                    aria-hidden="true"
                    className="development-service-accent block size-1.5 bg-primary"
                  />

                  <h3 className="mt-3 text-sm font-medium text-foreground">
                    {service}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="development-statement-label font-label text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Continuous Development
            </p>
          </div>

          <div>
            <p className="development-statement max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
              Keep your digital product moving forward.{" "}
              <span className="text-muted-foreground">
                Improve, adapt, and build on what already works.
              </span>
            </p>
          </div>
        </div>

        <div className="ongoing-development-metadata mt-16 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-label text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Support / Improvement / Growth
          </span>

          <span className="font-label text-[10px] text-muted-foreground">
            {developmentServiceCount} capabilities
          </span>
        </div>
      </div>
    </section>
  );
};

export default OngoingDevelopment;
