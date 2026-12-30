import type { Metadata } from "next";
import Image from "next/image";
import FinalCta from "../components/FinalCta";
import { recentProjects } from "../lib/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mathias Dorr builds websites that bring in calls, leads, and sales. You work directly with him from the first call to launch.",
  openGraph: {
    type: "website",
    url: "/about",
    siteName: "4HourWebsite.ai",
    title: "About | 4HourWebsite.ai",
    description:
      "Mathias Dorr builds websites that bring in calls, leads, and sales. You work directly with him from the first call to launch.",
  },
  twitter: {
    card: "summary",
    title: "About | 4HourWebsite.ai",
    description:
      "Mathias Dorr builds websites that bring in calls, leads, and sales. You work directly with him from the first call to launch.",
  },
};

const benefits = [
  {
    title: "Your site has a job",
    description:
      "Before I build anything, we decide what it should do: book calls, collect leads, or sell.",
  },
  {
    title: "It works with the tools you already use",
    description:
      "Your email list, calendar, and payments get connected, so nothing gets lost.",
  },
  {
    title: "You get it fast",
    description:
      "I've built websites for more than 10 years. What used to take weeks now takes hours.",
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
                Your website should{" "}
                <span className="gradient-text">bring in business.</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
                Most websites look fine and do nothing. I&apos;ve spent 10 years
                in customer experience, learning why people buy, why they leave,
                and what brings them back. I use that to build you a site that
                gets calls, leads, and sales, usually in a day, for a lot less
                than an agency charges.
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
              <div className="w-[220px] sm:w-[300px] aspect-square rounded-2xl overflow-hidden border border-border">
                <Image
                  src="/mathias-dorr.png"
                  alt="Mathias Dorr"
                  width={1254}
                  height={1254}
                  sizes="(min-width: 640px) 300px, 220px"
                  preload
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What That Means */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-12 text-center">
            What that means for you
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:max-lg:max-w-xl mx-auto">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-border p-6 pl-8"
              >
                <div className="absolute left-0 top-6 w-1 h-8 gradient-bg rounded-full" />
                <h3 className="text-lg lg:text-base font-semibold text-foreground mb-2">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {recentProjects.map((project) => (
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
                    sizes="(min-width: 768px) 384px, 100vw"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                    {project.category}
                  </p>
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

      {/* Why I Do This */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-6 text-center">
            Why I do this
          </h2>
          <div className="bg-white rounded-xl border border-border p-8 text-center">
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Small businesses shouldn&apos;t have to pay $5,000 and wait two
              months for a good website. I also genuinely love it. Starting
              with a blank screen and seeing a site go live the same day never
              gets old.
            </p>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
