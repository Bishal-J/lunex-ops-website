import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Refund Policy | Lunex OPS",
  description:
    "Understand the cancellation, payment, and refund terms for services provided by Lunex OPS.",
  alternates: {
    canonical: "/refund-policy",
  },
};

const sections = [
  {
    number: "01",
    title: "Overview",
    content: [
      "At Lunex OPS, we work closely with clients to understand their requirements and deliver digital solutions based on agreed project scopes.",
      "Since our services involve custom design, development, planning, and dedicated time and resources, refunds are assessed based on the nature of the work completed and the terms agreed upon before the project begins.",
    ],
  },
  {
    number: "02",
    title: "Project Payments",
    content: [
      "Payments may be structured as an initial advance, milestone-based payments, or another schedule agreed upon in the project proposal or written agreement.",
      "Each payment is associated with the agreed project scope, resources, and work schedule. The applicable payment terms will be communicated to the client before work begins.",
    ],
  },
  {
    number: "03",
    title: "Refund Eligibility",
    content: [
      "Refund requests may be considered in the following circumstances:",
      "Each request will be reviewed individually against the project agreement, payment history, and work already performed.",
    ],
    items: [
      "A project is cancelled before work has started, subject to any applicable non-recoverable costs.",
      "A service cannot be delivered due to circumstances directly attributable to Lunex OPS.",
      "A duplicate payment or an incorrect charge has been made.",
      "A specific refund arrangement was agreed upon in writing before the project began.",
    ],
  },
  {
    number: "04",
    title: "Non-Refundable Payments",
    content: [
      "Unless otherwise agreed in writing or required by applicable law, the following are generally non-refundable:",
    ],
    items: [
      "Payments for work already completed and delivered.",
      "Approved milestones that have been completed.",
      "Third-party purchases, licences, subscriptions, or expenses incurred specifically for the project.",
      "Costs that cannot reasonably be recovered after a project has been initiated.",
    ],
  },
  {
    number: "05",
    title: "Project Cancellation",
    content: [
      "A client who wishes to cancel a project should notify Lunex OPS in writing as soon as possible.",
      "Upon receiving a cancellation request, we will review the project's progress, completed work, outstanding payments, and expenses already incurred.",
      "Any eligible refund will be calculated after accounting for completed work and applicable non-recoverable costs, subject to the project agreement and applicable law.",
    ],
  },
  {
    number: "06",
    title: "Scope Changes and Delays",
    content: [
      "Changes in project requirements, delayed feedback, missing materials, or delays in client approvals do not automatically qualify for a refund.",
      "If the original project scope needs to change, both parties should agree on any revised costs, deliverables, and timelines before the additional work proceeds.",
    ],
  },
  {
    number: "07",
    title: "How to Request a Refund",
    content: [
      <>
        To request a refund, contact Lunex OPS through our{" "}
        <Link
          href="/contact"
          className="text-foreground underline decoration-primary underline-offset-4 hover:text-primary"
        >
          contact page
        </Link>
        .
      </>,
      "Please include the following information:",
      "We may request additional information if necessary to review your request.",
    ],
    items: [
      "Your name and registered email address.",
      "Project name or service details.",
      "Payment date and amount.",
      "Reason for requesting the refund.",
      "Any relevant payment reference or supporting information.",
    ],
  },
  {
    number: "08",
    title: "Refund Review and Processing",
    content: [
      "Refund requests will be reviewed individually. We will communicate the outcome and, where applicable, the refund amount and expected processing timeline.",
      "Approved refunds will generally be issued through the original payment method where possible. Processing times may vary depending on the payment provider or financial institution.",
    ],
  },
  {
    number: "09",
    title: "Third-Party Services",
    content: [
      "Payments made directly to third-party providers, including hosting platforms, domain registrars, software providers, and subscription services, are governed by their respective refund policies.",
      "Lunex OPS cannot guarantee refunds for charges made directly by those providers.",
    ],
  },
  {
    number: "10",
    title: "Policy Updates",
    content: [
      "Lunex OPS may update this Refund Policy from time to time. Changes will be published on this page with a revised update date.",
      "The refund terms agreed upon in an individual project agreement will apply to that project where they differ from this general policy, subject to applicable law.",
    ],
  },
  {
    number: "11",
    title: "Contact",
    content: [
      <>
        If you have questions about payments, cancellations, or refund requests,
        please contact Lunex OPS through our{" "}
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

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-primary" />
            <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
              Legal / Refund Policy
            </span>
          </div>

          <h1 className="mt-8 font-headline text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            Refund <span className="text-primary">Policy.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Clear terms. Transparent expectations. Understand how payments,
              cancellations, and refund requests are handled for our services.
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

      {/* Refund Policy Content */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16 lg:py-24">
        {/* Introduction */}
        <div className="mb-14 border-b border-border pb-10">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
            Our Commitment
          </span>

          <h2 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">
            Fair terms. Clear expectations.
          </h2>

          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            We believe good working relationships begin with clear expectations.
            This policy explains how we handle project payments, cancellations,
            and refund requests so that clients understand the process before
            engaging our services.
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
                  Refund Policy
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
            </section>
          ))}
        </div>

        {/* Contact */}
        <section className="border-b border-border py-12">
          <div className="flex items-center gap-3">
            <span className="font-label text-xs font-bold text-primary">
              12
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
            If you have questions or need clarification regarding payments,
            cancellations, or refund requests, you can reach out to us through
            our website.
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
