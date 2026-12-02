import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Lunex OPS",
  description:
    "Learn how Lunex OPS collects, uses, and protects your personal information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    number: "01",
    title: "Introduction",
    content: [
      'Welcome to Lunex OPS ("we", "our", or "us").',
      "Lunex OPS is a digital product and development studio that designs and develops websites, custom web applications, and digital products for businesses and startups.",
      "We respect your privacy and are committed to protecting the personal information you share with us when visiting https://lunex-ops.com/.",
      "This Privacy Policy explains what information we collect, how we use it, how we protect it, and what choices you have regarding your personal information.",
    ],
  },
  {
    number: "02",
    title: "Information We Collect",
    content: [
      "We may collect the following types of information when you interact with our website.",
    ],
    subsections: [
      {
        title: "Information You Provide",
        description:
          "When you submit a project enquiry through our contact form, we may collect:",
        items: [
          ["Name", "Your name and identification details."],
          [
            "Company",
            "The name of your business or organization, if provided.",
          ],
          ["Email Address", "Your email address for communication."],
          [
            "Website",
            "Your existing business or project website, if applicable.",
          ],
          [
            "Project Type",
            "The type of project or service you are interested in.",
          ],
          ["Budget", "Your estimated project budget, if provided."],
          ["Timeline", "Your expected project timeline, if provided."],
          [
            "Project Details",
            "Information about your requirements, goals, or ideas.",
          ],
          [
            "Referral Information",
            "How you discovered Lunex OPS, if provided.",
          ],
        ],
      },
      {
        title: "Automatically Collected Information",
        description:
          "Depending on the technologies enabled on our website, we may automatically collect:",
        items: [
          ["IP Address", "Your internet protocol address."],
          ["Browser", "Browser type and version."],
          ["Device", "Device and operating system information."],
          ["Usage", "Pages visited and time spent on the website."],
          ["Referral Source", "The website or source that directed you to us."],
        ],
      },
    ],
  },
  {
    number: "03",
    title: "How We Use Your Information",
    content: [
      "We use the information collected for legitimate business and operational purposes, including:",
    ],
    items: [
      "To review and understand project enquiries.",
      "To respond to questions and service requests.",
      "To communicate about potential projects and collaborations.",
      "To understand your business requirements and prepare proposals or estimates.",
      "To improve our website, services, and user experience.",
      "To monitor website performance and troubleshoot technical issues.",
      "To protect our website against spam, misuse, and security threats.",
      "To comply with applicable legal obligations.",
    ],
    closing:
      "We only intend to use personal information for purposes relevant to your interaction with Lunex OPS.",
  },
  {
    number: "04",
    title: "Cookies & Tracking Technologies",
    content: [
      "Our website may use cookies and similar technologies to improve functionality, understand website usage, and enhance the browsing experience.",
      "Cookies are small text files stored on your device when you visit a website.",
    ],
    items: [
      "Essential Cookies — Required for basic website functionality and security.",
      "Analytics Cookies — Used to understand website traffic and performance, where enabled.",
      "Functional Cookies — Used to remember certain website preferences.",
    ],
    closing:
      "You can manage or disable cookies through your browser settings. Disabling certain cookies may affect website functionality. Where required by applicable law, we will obtain consent before using non-essential cookies.",
  },
  {
    number: "05",
    title: "Sharing of Information",
    content: [
      "Lunex OPS does not sell, rent, or trade your personal information to third parties.",
      "We may share information with trusted third-party service providers when necessary to operate our website and business, including:",
    ],
    items: [
      "Hosting Providers — To host and maintain our website and infrastructure.",
      "Email and Communication Services — To manage communications.",
      "Analytics Providers — To understand website traffic and performance, where enabled.",
      "Security Providers — To protect our website and prevent unauthorized access.",
    ],
    closing:
      "These providers may process information only as necessary to perform their services, subject to applicable obligations. We may also disclose information when required by law or to protect our rights.",
  },
  {
    number: "06",
    title: "Data Storage & Security",
    content: [
      "We take reasonable technical and organizational measures to protect personal information against unauthorized access, alteration, disclosure, loss, or destruction.",
      "These measures may include secure hosting infrastructure, access controls, and appropriate security practices.",
      "However, no method of transmitting or storing information over the internet is completely secure. While we make reasonable efforts to protect your information, we cannot guarantee absolute security.",
    ],
  },
  {
    number: "07",
    title: "Data Retention",
    content: [
      "We retain personal information only for as long as reasonably necessary to fulfill the purposes described in this Privacy Policy.",
    ],
    items: [
      "Project enquiries may be retained while we evaluate or manage potential business opportunities.",
      "Communication records may be retained to maintain business correspondence.",
      "Technical and analytics information may be retained according to applicable service provider settings.",
    ],
    closing:
      "We may retain certain information for longer periods where necessary to meet legal, regulatory, accounting, or legitimate business requirements. When information is no longer required, we will take reasonable steps to delete or anonymize it, subject to applicable legal obligations.",
  },
  {
    number: "08",
    title: "Your Privacy Rights",
    content: [
      "Depending on applicable laws, including India's Digital Personal Data Protection Act, 2023, you may have rights concerning your personal information.",
    ],
    items: [
      "Right to Access — Request information about personal data we process about you.",
      "Right to Correction — Request correction of inaccurate or incomplete information.",
      "Right to Erasure — Request deletion of your personal information, subject to applicable legal requirements.",
      "Right to Withdraw Consent — Withdraw consent where processing is based on your consent.",
      "Right to Grievance Redressal — Raise concerns regarding the handling of your personal information.",
      "Right to Nominate — Nominate another individual to exercise your rights in accordance with applicable law.",
    ],
    closing:
      "To exercise these rights, contact us using the details provided below. We will respond in accordance with applicable laws.",
  },
  {
    number: "09",
    title: "Third-Party Websites & Services",
    content: [
      "Our website may contain links to third-party websites, platforms, or services.",
      "These external websites operate independently and have their own privacy policies and practices.",
      "Lunex OPS is not responsible for the privacy practices, content, or security of third-party websites. We encourage you to review their respective privacy policies before sharing personal information with them.",
    ],
  },
  {
    number: "10",
    title: "Children's Privacy",
    content: [
      "Our website and services are intended for businesses, professionals, startups, and individuals seeking digital development services.",
      "We do not knowingly collect personal information from children in circumstances where such collection is not permitted by applicable law.",
      "If you believe that a child has provided personal information to us in violation of applicable requirements, please contact us so that we can take appropriate action.",
    ],
  },
  {
    number: "11",
    title: "International Data Transfers",
    content: [
      "Some third-party service providers used to operate our website or business may process or store information on servers located outside India.",
      "Where personal information is transferred or processed internationally, we will take appropriate steps to ensure that such processing is carried out in accordance with applicable data protection laws and requirements.",
    ],
  },
  {
    number: "12",
    title: "Changes to This Privacy Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our business operations, website functionality, technology, or applicable legal requirements.",
      'Any updates will be published on this page along with the revised "Last Updated" date.',
      "We encourage visitors to review this page periodically to stay informed about how their information is handled.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-primary" />
            <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
              Legal / Privacy
            </span>
          </div>

          <h1 className="mt-8 font-headline text-5xl font-bold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-8xl">
            Privacy <span className="text-primary">Policy.</span>
          </h1>

          <div className="mt-10 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Your privacy matters. Learn how we collect, use, and protect the
              information you share with Lunex OPS.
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

      {/* Policy Content */}
      <section className="mx-auto w-full max-w-4xl px-6 py-16 lg:py-24">
        <div className="mb-14 border-b border-border pb-10">
          <span className="font-label text-xs uppercase tracking-[0.2em] text-primary">
            Our Commitment
          </span>
          <h2 className="mt-5 font-headline text-2xl font-bold tracking-tight sm:text-3xl">
            Transparency builds trust.
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            We believe in being transparent about how personal information is
            handled. This policy outlines our practices and your rights when
            interacting with our website.
          </p>
        </div>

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
                  Privacy Policy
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

              {section.subsections?.map((subsection) => (
                <div key={subsection.title} className="mt-8">
                  <h3 className="font-headline text-lg font-bold">
                    {subsection.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
                    {subsection.description}
                  </p>

                  <ul className="mt-5 space-y-4">
                    {subsection.items.map(([title, description]) => (
                      <li
                        key={title}
                        className="flex gap-4 text-sm leading-7 text-muted-foreground sm:text-base"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 bg-primary" />
                        <span>
                          <strong className="font-semibold text-foreground">
                            {title}:
                          </strong>{" "}
                          {description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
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
              13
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
            If you have questions, concerns, or requests regarding this Privacy
            Policy or the handling of your personal information, you can contact
            us through our website.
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
              <a
                href="/contact"
                className="mt-3 block text-sm hover:text-primary"
              >
                Get in touch ↗
              </a>
            </div>

            <div className="sm:col-span-2">
              <span className="font-label text-[10px] uppercase tracking-widest text-muted-foreground">
                Privacy Contact Email
              </span>
              <p className="mt-3 text-sm text-muted-foreground">
                [Insert your official business email address]
              </p>
            </div>
          </div>
        </section>

        {/* Closing */}
        <div className="mt-10 border border-primary bg-primary/10 p-6">
          <span className="font-label text-[10px] uppercase tracking-widest text-primary">
            Lunex OPS / Legal
          </span>
          <p className="mt-2 font-headline text-xl font-bold">
            Built on transparency.
          </p>
          <p className="mt-3 font-label text-[10px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} Lunex OPS
          </p>
        </div>
      </section>
    </main>
  );
}
