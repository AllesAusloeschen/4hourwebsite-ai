import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Websites built by Mathias Dorr, plus sample designs for local businesses.",
  openGraph: {
    type: "website",
    url: "/portfolio",
    siteName: "4HourWebsite.ai",
    title: "Portfolio | 4HourWebsite.ai",
    description:
      "Websites built by Mathias Dorr, plus sample designs for local businesses.",
  },
  twitter: {
    card: "summary",
    title: "Portfolio | 4HourWebsite.ai",
    description:
      "Websites built by Mathias Dorr, plus sample designs for local businesses.",
  },
};

type CaseStudy = {
  title: string;
  category: string;
  url: string;
  screenshot: string;
  note?: string;
  sections: { heading: string; text: string }[];
};

const caseStudies: CaseStudy[] = [
  {
    title: "fiorellard.com",
    category: "Nutrition Practice",
    url: "https://fiorellard.com",
    screenshot: "/portfolio-fiorellard.png",
    note: "Built for my partner's practice.",
    sections: [
      {
        heading: "What they needed",
        text: "Fiorella DiCarlo, RD, CDN, LDN, sees clients, works with doctors, and appears on TV. She needed one site that worked for all three.",
      },
      {
        heading: "What I built",
        text: "A clear page for each group: services for clients, a referral page for doctors, and a media page for producers.",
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
        text: "A 60-second quiz that gives each visitor a risk profile and a next step.",
      },
    ],
  },
  {
    title: "Clearview Dermatology",
    category: "Sample design",
    url: "https://spec-derm.vercel.app",
    screenshot: "/portfolio-clearview-derm.png",
    sections: [
      {
        heading: "What this shows",
        text: "How a small office can look as polished as a big one, with separate pages for medical and cosmetic care and an easy way to book.",
      },
    ],
  },
  {
    title: "Summit Physical Therapy",
    category: "Sample design",
    url: "https://spec-physio.vercel.app",
    screenshot: "/portfolio-summit-physio.png",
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
                <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                  {study.category}
                </p>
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
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {section.text}
                      </p>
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
      <section className="pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-bg rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Want yours here?
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Tell me about your business and I&apos;ll tell you what I&apos;d build.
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
