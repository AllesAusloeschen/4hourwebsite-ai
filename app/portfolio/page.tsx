import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "See real websites built by 4HourWebsite.ai. Case studies across healthcare, ecommerce, and local service businesses  - custom sites with real conversion strategy.",
  openGraph: {
    title: "Portfolio | 4HourWebsite.ai",
    description:
      "Real websites built for real businesses. Custom, conversion-optimized, and live in 4 hours.",
  },
};

type CaseStudy = {
  title: string;
  category: string;
  url: string;
  screenshot: string;
  note?: string;
  isDemo?: boolean;
  sections: { heading: string; text?: string; items?: string[] }[];
};

const caseStudies: CaseStudy[] = [
  {
    title: "fiorellard.com",
    category: "Nutrition Practice",
    url: "https://fiorellard.com",
    screenshot: "/portfolio-fiorellard.png",
    note: "Built for my partner's nutrition practice.",
    sections: [
      {
        heading: "What they needed",
        text: "Fiorella DiCarlo, RD, CDN, LDN, sees clients, works with doctors, and appears on TV. She needed one site that worked for all three.",
      },
      {
        heading: "What I built",
        text: "A complete site with a clear page for each group: services for clients, a referral page for doctors, and a media page for producers.",
      },
      {
        heading: "What it does",
        items: [
          "Lets new clients see her services and book",
          "Gives doctors a simple way to refer patients",
          "Shows producers her TV and press work in one place",
          "Uses a quiz to send each subscriber emails that fit their needs",
        ],
      },
    ],
  },
  {
    title: "glp1stability.com",
    category: "Online Program",
    url: "https://glp1stability.com",
    screenshot: "/portfolio-glp1stability.png",
    note: "Also built for my partner's practice.",
    sections: [
      {
        heading: "What they needed",
        text: "A way to help people on GLP-1 medications figure out where to start.",
      },
      {
        heading: "What I built",
        text: "A site built around a 60-second quiz.",
      },
      {
        heading: "What it does",
        items: [
          "Gives each visitor a risk profile and a next step",
          "Collects emails from people who want help",
          "Follows up with emails based on their answers",
        ],
      },
    ],
  },
  {
    title: "Clearview Dermatology",
    category: "Sample Build / Medical Practice",
    url: "https://spec-derm.vercel.app",
    screenshot: "/portfolio-clearview-derm.png",
    isDemo: true,
    sections: [
      {
        heading: "What this shows",
        text: "How a small dermatology office can look as polished as a big one, with separate pages for medical and cosmetic care and an easy way to book.",
      },
    ],
  },
  {
    title: "Summit Physical Therapy",
    category: "Sample Build / Local Service Business",
    url: "https://spec-physio.vercel.app",
    screenshot: "/portfolio-summit-physio.png",
    isDemo: true,
    sections: [
      {
        heading: "What this shows",
        text: "How a local clinic can stand out from the chains, with a page for each treatment and a booking button on every page.",
      },
    ],
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24 gradient-bg-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Recent <span className="gradient-text">work</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Every project starts with strategy. These aren&apos;t just
              pretty pages  - they&apos;re business tools designed to convert.
            </p>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Live sites I&apos;ve built, plus sample designs that show
              what&apos;s possible for your industry.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {caseStudies.map((study, index) => (
            <div
              key={study.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              {/* Screenshot placeholder */}
              <div
                className={`${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="aspect-video rounded-2xl border border-border overflow-hidden">
                  <img
                    src={study.screenshot || ""}
                    alt={`${study.title} screenshot`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Details */}
              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {study.category}
                  </p>
                  {study.isDemo && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Sample design
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  {study.title}
                </h2>

                {study.note && (
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {study.note}
                  </p>
                )}

                <div className="space-y-4 mb-6">
                  {study.sections.map((section) => (
                    <div key={section.heading}>
                      <h3 className="text-sm font-semibold text-foreground mb-1">
                        {section.heading}
                      </h3>
                      {section.text && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {section.text}
                        </p>
                      )}
                      {section.items && (
                        <ul className="mt-2 space-y-2">
                          {section.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-muted-foreground"
                            >
                            <svg
                              className="w-4 h-4 text-primary shrink-0 mt-0.5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>

                {study.url !== "#" && (
                  <a
                    href={study.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
                  >
                    Visit live site
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-bg rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Want to be the next case study?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Let&apos;s build something that actually works for your business.
            </p>
            <div className="mt-8">
              <Link
                href="/book"
                className="inline-block bg-white text-foreground px-8 py-3.5 rounded-full font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                Book Your Build
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
