import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | Lunex OPS",
  description:
    "Read the terms and conditions governing your use of the Lunex OPS website and services.",
  alternates: {
    canonical: "/terms-of-use",
  },
};

const sections = [
  {
    number: "01",
    title: "Acceptance of Terms",
    content: [
      "By accessing or using the Lunex OPS website, submitting an enquiry, or engaging our services, you agree to these Terms of Use. If you do not agree with these terms, please do not use our website or services.",
      "These terms apply to visitors, prospective clients, and clients engaging Lunex OPS for website development, web application development, and related digital services.",
    ],
  },
  {
    number: "02",
    title: "Our Services",
    content: [
      "Lunex OPS provides digital services that may include website design and development, custom web applications, ongoing development, maintenance, and other services agreed upon with a client.",
      "The exact scope, deliverables, timelines, pricing, and project requirements will be defined separately through a proposal, quotation, statement of work, or other written agreement.",
      "We reserve the right to modify, suspend, or discontinue any part of our website or publicly described services.",
    ],
  },
  {
    number: "03",
    title: "Project Enquiries and Agreements",
    content: [
      "Submitting a project enquiry through our website does not create a client relationship or guarantee that Lunex OPS will accept the project.",
      "A project is considered confirmed only after the scope, pricing, payment terms, and other relevant details have been agreed upon in writing by both parties.",
      "Any project-specific agreement will take precedence over these general terms where the two documents conflict.",
    ],
  },
  {
    number: "04",
    title: "Client Responsibilities",
    content: [
      "Clients are responsible for providing accurate information, project requirements, content, feedback, approvals, and other materials reasonably required to complete the agreed work.",
    ],
    items: [
      "Provide the necessary information and materials on time.",
      "Ensure they have the rights to all materials they provide.",
      "Review deliverables and provide feedback within agreed timelines.",
      "Make payments according to the agreed payment schedule.",
      "Use delivered websites and applications lawfully.",
    ],
    closing:
      "Delays in providing materials, feedback, or approvals may affect project timelines and delivery dates.",
  },
  {
    number: "05",
    title: "Pricing and Payments",
    content: [
      "Project pricing, payment schedules, deposits, and milestone payments will be communicated and agreed upon before work begins.",
      "Clients are responsible for making payments within the agreed timelines. Delayed payments may result in paused work, delayed delivery, or suspension of services until outstanding amounts are settled.",
      "Any additional work outside the agreed project scope may require a separate quotation and approval.",
    ],
  },
  {
    number: "06",
    title: "Changes and Additional Work",
    content: [
      "Requests that materially change the original scope, features, functionality, or deliverables may be treated as additional work.",
      "Such changes may affect the project cost and timeline. We will communicate any significant changes and obtain approval before proceeding with additional work.",
    ],
  },
  {
    number: "07",
    title: "Intellectual Property",
    content: [
      "Unless otherwise agreed in writing, ownership of custom deliverables created specifically for a client will transfer to the client after full payment of all applicable project fees.",
      "Until full payment is received, Lunex OPS retains ownership of the unpaid deliverables and may withhold their release or transfer.",
      "Third-party libraries, frameworks, fonts, stock assets, plugins, and other licensed materials remain subject to their respective licences and terms. They are not transferred beyond the rights permitted by those licences.",
      "Lunex OPS retains ownership of its pre-existing tools, internal processes, reusable components, know-how, and development methodologies.",
    ],
  },
  {
    number: "08",
    title: "Portfolio and Project References",
    content: [
      "Unless otherwise agreed in writing, Lunex OPS may reference publicly launched client projects in its portfolio, case studies, and promotional materials.",
      "We will not intentionally publish confidential client information or private project materials without appropriate permission.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Services",
    content: [
      "Projects may involve third-party platforms and services such as hosting providers, domain registrars, payment processors, analytics tools, APIs, and software integrations.",
      "These services are governed by their own terms, policies, and availability. Lunex OPS is not responsible for interruptions, changes, pricing, or failures caused by third-party providers outside our reasonable control.",
      "Any third-party subscription or usage charges will be the responsibility of the client unless otherwise agreed in writing.",
    ],
  },
  {
    number: "10",
    title: "Warranties and Service Limitations",
    content: [
      "We aim to deliver services with reasonable care and professional skill in accordance with the agreed project scope.",
      "However, we do not guarantee that every website, application, or service will be uninterrupted, error-free, compatible with every device or third-party platform, or achieve a particular business result.",
      "Any specific support, maintenance, warranty, or post-launch obligations will be governed by the relevant project agreement.",
    ],
  },
  {
    number: "11",
    title: "Limitation of Liability",
    content: [
      "To the maximum extent permitted by applicable law, Lunex OPS will not be liable for indirect, incidental, special, or consequential losses, including loss of profits, revenue, business opportunities, data, or goodwill arising from the use of our website or services.",
      "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law.",
    ],
  },
  {
    number: "12",
    title: "Termination",
    content: [
      "Either party may request termination of an active project in accordance with the terms of the applicable project agreement.",
      "If a project is terminated, the client remains responsible for payment for work completed and approved expenses incurred up to the termination date, subject to the agreed project terms and applicable refund policy.",
    ],
  },
  {
    number: "13",
    title: "Privacy",
    content: [
      <>
        Any personal information collected through our website or services is
        handled in accordance with our{" "}
        <Link
          href="/privacy-policy"
          className="text-foreground underline decoration-primary underline-offset-4 hover:text-primary"
        >
          Privacy Policy
        </Link>
        .
      </>,
    ],
  },
  {
    number: "14",
    title: "Changes to These Terms",
    content: [
      "We may update these Terms of Use from time to time. Any changes will be published on this page with an updated revision date.",
      "Your continued use of our website after updated terms are published constitutes acceptance of the revised terms, to the extent permitted by applicable law.",
    ],
  },
  {
    number: "15",
    title: "Governing Law",
    content: [
      <>
        These terms will be governed by the laws of{" "}
        <strong className="font-semibold text-foreground">
          [Insert applicable jurisdiction]
        </strong>
        , without regard to conflict-of-law principles. Any disputes arising
        from these terms will be subject to the jurisdiction of the competent
        courts in that jurisdiction, subject to applicable law.
      </>,
    ],
  },
  {
    number: "16",
    title: "Contact",
    content: [
      <>
        If you have questions about these Terms of Use, please contact Lunex OPS
        through our{" "}
        <Link
          href="/contact"
          className="text-foreground underline decoration-primary underline-offset-4 hover:text-primary"
        >
          contact page
        </Link>
        .
      </>,
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-primary" />
            <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
              Legal / Terms of Use
            </span>
          </div>

          <h1 className="mt-8 font-headline text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            Terms of <span className="text-primary">Use.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Clear terms. Transparent expectations. Understand the conditions
              that govern your use of our website and services.
            </p>

            <div className="shrink-0">
              <span className="font-label text-[10px] uppercase tracking-widest text-muted-foreground">
                Last Updated
              </span>
              <p className="mt-2 font-label text-sm text-foreground">
                DECEMBER 02, 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16 lg:py-24">
        {/* Introduction */}
        <div className="mb-14 border-b border-border pb-10">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
            Our Agreement
          </span>

          <h2 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">
            Clarity at every step.
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            We believe good working relationships begin with clear expectations.
            These terms explain the responsibilities, conditions, and guidelines
            that apply when you interact with Lunex OPS or engage our services.
          </p>
        </div>

        {/* Sections */}
        <div>
          {sections.map((section) => (
            <section
              key={section.number}
              className="border-b border-border py-10 first:pt-0"
            >
              <div className="flex items-center gap-3">
                <span className="font-label text-xs font-bold text-primary">
                  {section.number}
                </span>
                <span className="h-px w-8 bg-primary" />
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Terms of Use
                </span>
              </div>

              <h2 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">
                {section.title}
              </h2>

              {section.content.map((paragraph, index) => (
                <p
                  key={index}
                  className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8"
                >
                  {paragraph}
                </p>
              ))}

              {section.items && (
                <ul className="mt-6 space-y-4">
                  {section.items.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-4 text-sm leading-7 text-muted-foreground sm:text-base"
                    >
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.closing && (
                <p className="mt-6 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                  {section.closing}
                </p>
              )}
            </section>
          ))}
        </div>

        {/* Contact */}
        <section className="border-b border-border py-12">
          <div className="flex items-center gap-3">
            <span className="font-label text-xs font-bold text-primary">
              17
            </span>
            <span className="h-px w-8 bg-primary" />
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Get in touch
            </span>
          </div>

          <h2 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">
            Contact Us
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            If you have questions or need clarification regarding these Terms of
            Use, you can reach out to us through our website.
          </p>

          <div className="mt-8 grid gap-6 border border-border bg-card p-6 sm:grid-cols-2">
            <div>
              <span className="font-label text-[10px] uppercase tracking-widest text-muted-foreground">
                Website
              </span>
              <a
                href="https://lunex-ops.com/"
                className="mt-3 block text-sm hover:text-primary"
              >
                lunex-ops.com ↗
              </a>
            </div>

            <div>
              <span className="font-label text-[10px] uppercase tracking-widest text-muted-foreground">
                Contact Page
              </span>
              <Link
                href="/contact"
                className="mt-3 block text-sm hover:text-primary"
              >
                Get in touch ↗
              </Link>
            </div>
          </div>
        </section>

        {/* Closing */}
        <div className="mt-10 border border-primary bg-primary/10 p-6">
          <span className="font-label text-[10px] uppercase tracking-widest text-primary">
            Lunex OPS / Legal
          </span>
          <p className="mt-2 font-headline text-xl font-bold">
            Built on clear expectations.
          </p>
          <p className="mt-3 font-label text-[10px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Lunex OPS
          </p>
        </div>
      </section>
    </main>
  );
}
