import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Mathias Dorr  - CX operations professional, not a coder. 10+ years in WordPress, now building modern sites with Claude Code and Vercel. The honest story behind 4HourWebsite.ai.",
  openGraph: {
    title: "About | 4HourWebsite.ai",
    description:
      "Meet Mathias Dorr. CX operations professional turned AI-assisted web developer.",
  },
};

const benefits = [
  {
    title: "Your site has a job.",
    description:
      "Before I build anything, we decide what it should do: book calls, collect leads, or sell.",
  },
  {
    title: "It works with the tools you already use.",
    description:
      "Your email list, calendar, and payments get connected, so leads don't sit in an inbox.",
  },
  {
    title: "You get it fast.",
    description:
      "I've been building websites for more than 10 years, and AI tools now let me do in hours what used to take weeks.",
  },
];

// Copied from the case studies in app/portfolio/page.tsx - keep in sync
const projects = [
  {
    title: "fiorellard.com",
    category: "Authority Site / Healthcare Professional",
    url: "https://fiorellard.com",
    screenshot: "/portfolio-fiorellard.png",
    description:
      "Built a multi-page authority site with strategic page architecture: a media features section for credibility, dedicated service pages for each vertical, a doctor referral page (/refer) designed as a lead capture funnel, and integrated interactive tools. Every page was designed with a specific conversion goal in mind.",
  },
  {
    title: "Clearview Dermatology",
    category: "Sample Build / Medical Practice",
    url: "https://spec-derm.vercel.app",
    screenshot: "/portfolio-clearview-derm.png",
    isDemo: true,
    description:
      "Clean, calm authority design built around a sage palette that signals medical trust without feeling sterile. Separate service pages for medical vs cosmetic dermatology, patient testimonial layout, a frictionless contact/booking flow, and local SEO structure ready to target a specific metro market.",
  },
  {
    title: "Summit Physical Therapy",
    category: "Sample Build / Local Service Business",
    url: "https://spec-physio.vercel.app",
    screenshot: "/portfolio-summit-physio.png",
    isDemo: true,
    description:
      "Bold navy-and-orange design that stands out from generic healthcare templates. Evidence-based messaging positioned against the chain-clinic norm, dedicated service pages for each treatment area, and a hero-level booking CTA that repeats throughout the site so no page is a dead end.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24 gradient-bg-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-4">
                About
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1]">
                I&apos;m not a programmer.{" "}
                <span className="gradient-text">That&apos;s the point.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                You don&apos;t need a programmer. You need a website that brings
                in business. I&apos;ve spent 10 years in customer experience,
                learning why people buy, why they leave, and what brings them
                back. I use that to build your site, usually in a day, for a lot
                less than an agency charges.
              </p>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                You&apos;ll work directly with me from the first call to launch.
                Nothing gets outsourced.
              </p>
              <p className="mt-6 text-sm text-muted-foreground">
                Mathias Dorr, Florida
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-72 h-80 rounded-2xl overflow-hidden border border-border">
                <Image
                  src="/mathias-headshot.png"
                  alt="Mathias Dorr"
                  width={288}
                  height={320}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Honest Story */}
      <section className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-8">
            The honest story
          </h2>
          <div className="prose prose-lg text-muted-foreground space-y-5 leading-relaxed">
            <p>
              The tools to build modern websites exist for anyone willing to
              learn. But knowing <em>what</em> to build and <em>how</em> to
              structure it so it actually works for your business - that is a
              completely different skill.
            </p>
            <p>
              Most people who try end up with pretty pages that do not do
              anything. They look great in a screenshot but do not capture
              leads, do not convert visitors, and do not integrate with the
              tools the business actually runs on.
            </p>
            <p>
              That is where my background matters. After 10+ years building
              websites and 10 years in CX operations and retention across DTC
              and ecommerce brands, I understand what makes websites{" "}
              <em>work</em>. Not just look good - but actually capture leads,
              segment audiences, qualify prospects, and drive conversions.
            </p>
            <p>
              I genuinely love doing this work. Building something from a blank
              screen and watching it go live the same day never gets old. That
              energy shows up in every project.
            </p>
            <p>
              So why pay me instead of figuring it out yourself? Because
              you are busy running your business. And even if you learned the
              tools, you would still need the decade of marketing and
              conversion thinking that goes into every page I build.
            </p>
          </div>
        </div>
      </section>

      {/* What That Means */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-12 text-center">
            What that means for you
          </h2>
          <div className="space-y-8">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-border p-6 pl-8"
              >
                <div className="absolute left-0 top-6 w-1 h-8 gradient-bg rounded-full" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-12 text-center">
            Recent work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl border border-border overflow-hidden card-hover"
              >
                <div className="aspect-video overflow-hidden border-b border-border">
                  <Image
                    src={project.screenshot}
                    alt={`${project.title} screenshot`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                    {project.category}
                  </p>
                  {project.isDemo && (
                    <span className="inline-block mb-2 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                      Demo build  -  not a real client
                    </span>
                  )}
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Exists */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-6 text-center">
            Why this service exists
          </h2>
          <div className="bg-white rounded-xl border border-border p-8 text-center">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Professionals and small business owners deserve modern,
              effective websites without the $5,000+ price tag or 8-week
              timeline. AI-assisted development makes it possible to deliver
              custom sites fast. My CX and marketing background makes sure
              they actually work. That&apos;s the combination. And it
              doesn&apos;t stop at websites  - I build full web applications
              too: tools with user accounts, databases, dashboards, and
              real business logic under the hood.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gradient-bg rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center text-white">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Let&apos;s build something together
            </h2>
            <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
              Book a quick call and tell me about your business.
              I&apos;ll tell you exactly what I&apos;d build and why.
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
