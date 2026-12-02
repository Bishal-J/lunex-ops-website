import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";
import TechnicalVisual from "../animations/TechnicalVisual";

const HeroSection = () => {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:py-20">
          {/* Content */}
          <div>
            {/* Eyebrow */}
            <ScrollReveal delay={0}>
              <div className="mb-8 flex items-center gap-3">
                <span aria-hidden="true" className="size-2 bg-primary" />

                <p className="font-label text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Digital Product & Development Studio
                </p>
              </div>
            </ScrollReveal>

            {/* Heading */}
            <ScrollReveal delay={0.1}>
              <h1
                id="hero-heading"
                className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl xl:text-8xl"
              >
                Digital experiences{" "}
                <span className="text-muted-foreground">
                  built to move your business forward.
                </span>
              </h1>
            </ScrollReveal>

            {/* Description */}
            <ScrollReveal delay={0.2}>
              <p className="mt-8 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Lunex <span className="text-primary">OPS</span> designs and
                develops high-performance websites and custom web applications
                that turn ideas into reliable digital products.
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal delay={0.3}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-neutral transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Start a Project
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  href="/work"
                  className="group inline-flex items-center justify-center gap-2 border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Explore Our Work
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Technical Visual */}
          <TechnicalVisual />
        </div>

        {/* Scroll Indicator */}
        <ScrollReveal delay={0.4}>
          <div className="hidden border-t border-border py-5 md:flex md:items-center md:justify-between">
            <span className="font-label text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Scroll to explore
            </span>

            <span className="font-label text-[10px] text-muted-foreground">
              01 / 08
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HeroSection;
