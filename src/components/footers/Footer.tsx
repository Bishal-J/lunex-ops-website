"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { exploreLinks, serviceLinks, legalLinks } from "@/data/static";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Footer = () => {
  const container = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  useGSAP(
    () => {
      const root = container.current;
      if (!root) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const brand = root.querySelector(".footer-brand");
        const columns = root.querySelectorAll(".footer-column");
        const bottom = root.querySelector(".footer-bottom");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top 85%",
            once: true,
          },
        });

        tl.fromTo(
          brand,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
          },
        )
          .fromTo(
            columns,
            { opacity: 0, y: 25 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.12,
              ease: "power3.out",
            },
            "-=0.4",
          )
          .fromTo(
            bottom,
            { opacity: 0, y: 15 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.2",
          );
      });

      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <footer ref={container} className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] lg:gap-8 lg:py-20">
          <div className="footer-brand max-w-md">
            <Link
              href="/"
              className="inline-flex shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              aria-label="Lunex OPS home"
            >
              <Image
                src="/logo-dark.svg"
                alt="Lunex OPS"
                width={165}
                height={44}
                className="block dark:hidden w-auto h-auto"
                priority
              />
              <Image
                src="/logo-light.svg"
                alt="Lunex OPS"
                width={165}
                height={44}
                className="hidden dark:block w-auto h-auto"
                priority
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Lunex <span className="text-primary">OPS</span> designs and
              develops thoughtful websites and custom web applications for
              businesses and startups.
            </p>
          </div>

          <div className="footer-column">
            <p
              id="footer-explore-heading"
              className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              Explore
            </p>

            <nav
              aria-labelledby="footer-explore-heading"
              className="mt-5 flex flex-col items-start gap-3"
            >
              {exploreLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <p
              id="footer-services-heading"
              className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              Services
            </p>

            <nav
              aria-labelledby="footer-services-heading"
              className="mt-5 flex flex-col items-start gap-3"
            >
              {serviceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <p
              id="footer-legal-heading"
              className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              Legal
            </p>

            <nav
              aria-labelledby="footer-legal-heading"
              className="mt-5 flex flex-col items-start gap-3"
            >
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <p
              id="footer-contact-heading"
              className="font-label text-xs uppercase tracking-[0.16em] text-muted-foreground"
            >
              Contact
            </p>

            <Link
              href="/contact"
              aria-labelledby="footer-contact-heading"
              className="group mt-5 inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-neutral transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Start a Project
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        <div className="footer-bottom flex flex-col gap-3 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-label text-[11px] text-muted-foreground">
            © {currentYear} Lunex <span className="text-primary">OPS</span>. All
            rights reserved.
          </p>

          <p className="font-label text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
            Digital systems / Web development
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
