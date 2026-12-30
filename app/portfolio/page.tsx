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
  url: string;
  screenshot: string;
  category?: string;
  description?: string;
  isDemo?: boolean;
  challenge?: string;
  solution?: string;
  highlights?: string[];
};

const caseStudies: CaseStudy[] = [
  {
    title: "fiorellard.com",
    category: "Authority Site / Healthcare Professional",
    url: "https://fiorellard.com",
    screenshot: "/portfolio-fiorellard.png",
    description: "Built for my partner's nutrition practice.",
    challenge:
      "Fiorella DiCarlo, a Registered Dietitian, needed a professional authority site that would showcase her media features, explain her services, and create a doctor referral funnel  - all while positioning her as a thought leader in GLP-1 nutrition and menopause wellness.",
    solution:
      "Built a multi-page authority site with strategic page architecture: a media features section for credibility, dedicated service pages for each vertical, a doctor referral page (/refer) designed as a lead capture funnel, and integrated interactive tools. Every page was designed with a specific conversion goal in mind.",
    highlights: [
      "Media features section for social proof",
      "Doctor referral funnel with lead capture",
      "Service-specific landing pages",
      "Integrated interactive tools",
      "SEO-optimized for healthcare keywords",
      "Mobile-responsive across all devices",
    ],
  },
  {
    title: "glp1stability.com",
    url: "https://glp1stability.com",
    screenshot: "/portfolio-glp1stability.png",
    description:
      "A site for people on GLP-1 medications, built around a 60-second quiz that gives each visitor a risk profile and a next step. Also built for my partner's practice.",
  },
  {
    title: "Clearview Dermatology",
    category: "Sample Build / Medical Practice",
    url: "https://spec-derm.vercel.app",
    screenshot: "/portfolio-clearview-derm.png",
    isDemo: true,
    challenge:
      "A sample build showing what an independent dermatology practice can get. Demonstrates how to differentiate from hospital-system clinics for local search, convert visitors into bookings, and clearly separate medical and cosmetic service lines without feeling corporate. Not a real client  - built as a preview for practices considering a custom site.",
    solution:
      "Clean, calm authority design built around a sage palette that signals medical trust without feeling sterile. Separate service pages for medical vs cosmetic dermatology, patient testimonial layout, a frictionless contact/booking flow, and local SEO structure ready to target a specific metro market.",
    highlights: [
      "Service architecture split by care type",
      "Booking-focused CTA structure",
      "Patient testimonial layout",
      "Local SEO-ready structure",
      "Mobile-first responsive layout",
      "Fast page loads on Vercel",
    ],
  },
  {
    title: "Summit Physical Therapy",
    category: "Sample Build / Local Service Business",
    url: "https://spec-physio.vercel.app",
    screenshot: "/portfolio-summit-physio.png",
    isDemo: true,
    challenge:
      "A sample build showing what an independent physical therapy practice can get. Demonstrates how to compete with larger chain clinics for online visibility, communicate clinical credibility, and make booking the obvious next step on every page. Not a real client  - built as a preview for practices considering a custom site.",
    solution:
      "Bold navy-and-orange design that stands out from generic healthcare templates. Evidence-based messaging positioned against the chain-clinic norm, dedicated service pages for each treatment area, and a hero-level booking CTA that repeats throughout the site so no page is a dead end.",
    highlights: [
      "Conversion-driven hero and page structure",
      "Dedicated service pages per treatment area",
      "Clinical credibility signals throughout",
      "Local SEO-ready structure",
      "Booking CTA repeated on every page",
      "Mobile-responsive across all breakpoints",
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
                  {study.category && (
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                      {study.category}
                    </p>
                  )}
                  {study.isDemo && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Sample design
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  {study.title}
                </h2>

                {study.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {study.description}
                  </p>
                )}

                {study.challenge && (
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      The Challenge
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.challenge}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      The Solution
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {study.solution}
                    </p>
                  </div>
                </div>
                )}

                {study.highlights && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-foreground mb-3">
                    Key Features
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {study.highlights.map((item) => (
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
                </div>
                )}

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
      <section className="pb-20 sm:pb-24">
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
                Book a Free Call
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
