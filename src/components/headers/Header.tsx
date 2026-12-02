"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { navigation } from "@/data/static";

gsap.registerPlugin(useGSAP);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline();

        intro
          .fromTo(
            ".header-logo",
            { opacity: 0, x: -15 },
            { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" },
          )
          .fromTo(
            ".desktop-nav-link",
            { opacity: 0, y: -10 },
            {
              opacity: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.08,
              ease: "power2.out",
            },
            "-=0.3",
          )
          .fromTo(
            ".header-cta",
            { opacity: 0, x: 12 },
            { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
            "-=0.25",
          );
      });

      return () => media.revert();
    },
    { scope: headerRef },
  );

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useGSAP(
    () => {
      if (!menuRef.current) return;

      const menu = menuRef.current;
      const links = menu.querySelectorAll(".mobile-nav-link");
      const cta = menu.querySelector(".mobile-nav-cta");

      // Kill any previous menu animation before creating a new one.
      menuTimeline.current?.kill();

      if (isMenuOpen) {
        menuTimeline.current = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        menuTimeline.current
          .fromTo(
            links,
            { opacity: 0, x: -15 },
            {
              opacity: 1,
              x: 0,
              duration: 0.35,
              stagger: 0.07,
            },
          )
          .fromTo(
            cta,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.4 },
            "-=0.1",
          );
      }

      return () => {
        menuTimeline.current?.kill();
      };
    },
    { dependencies: [isMenuOpen], scope: menuRef },
  );

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-border bg-background"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="header-logo shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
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

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="desktop-nav-link text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/contact"
          className="header-cta hidden items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-neutral transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:inline-flex"
        >
          Start a Project
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <span className="relative flex size-5 items-center justify-center">
            <Menu
              aria-hidden="true"
              className={`absolute size-5 transition-all duration-200 ${
                isMenuOpen
                  ? "rotate-45 scale-0 opacity-0"
                  : "rotate-0 scale-100 opacity-100"
              }`}
            />
            <X
              aria-hidden="true"
              className={`absolute size-5 transition-all duration-200 ${
                isMenuOpen
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-45 scale-0 opacity-0"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        ref={menuRef}
        className={`grid overflow-hidden border-t border-border bg-background transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col px-6 py-4"
            aria-label="Mobile navigation"
          >
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={isMenuOpen ? 0 : -1}
                className={`mobile-nav-link flex items-center justify-between py-4 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  index !== navigation.length - 1
                    ? "border-b border-border"
                    : ""
                }`}
              >
                {item.label}

                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-muted-foreground"
                />
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={closeMenu}
              tabIndex={isMenuOpen ? 0 : -1}
              className="mobile-nav-cta mt-4 flex items-center justify-between bg-primary px-5 py-4 text-sm font-semibold text-neutral transition-colors hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Start a Project
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
