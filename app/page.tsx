import Image from "next/image";
import Link from "next/link";
import FinalCta from "./components/FinalCta";
import SectionHeading from "./components/SectionHeading";
import PricingCard from "./components/PricingCard";
import { recentProjects } from "./lib/projects";

const audiences = [
  {
    title: "Local services",
    description:
      "Cleaning, landscaping, contractors, repair, and anyone who gives estimates.",
  },
  {
    title: "Health and wellness",
    description:
      "Private practices, dietitians, therapists, trainers, and med spas.",
  },
  {
    title: "Consultants and professionals",
    description: "Coaches, advisors, and experts who sell their time.",
  },
  {
    title: "New businesses",
    description:
      "You're just starting and need to look established from day one.",
  },
];

const fitLists = [
  {
    title: "A good fit if",
    good: true,
    items: [
      "Your site is old, or you don't have one",
      "You want one person to handle it for you",
      "You want people to call, book, or fill out a form",
    ],
  },
  {
    title: "Probably not a fit if",
    good: false,
    items: [
      "You have a big team that needs to approve everything",
      "You want to build and edit it all yourself",
      "You need a large online store in 4 hours",
    ],
  },
];

const differentiators = [
  {
    title: "More calls and leads",
    description:
      "Clear buttons and simple forms make it easy for people to reach you.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    title: "Easy to find",
    description:
      "Set up so Google knows what you do and where you do it.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    title: "Works with your tools",
    description:
      "Your calendar, email list, and payments can connect to your site.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
  },
  {
    title: "Know what's working",
    description:
      "See how many people visit and where they come from. Included with Premium and Advanced.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const leadTools = [
  {
    title: "Quizzes",
    description:
      "Ask a few questions and point people to the right service.",
  },
  {
    title: "Scorecards",
    description: "Show people how they're doing and what to fix first.",
  },
  {
    title: "Calculators",
    description: "Give people a price or a number on the spot.",
  },
];

const leadToolExamples = [
  { label: "GLP-1 quiz", url: "https://www.glp1stability.com/quiz" },
  {
    label: "Protein Calculator",
    url: "https://www.fiorellard.com/tools/protein-calculator",
  },
  {
    label: "Menopause Nutrition Score",
    url: "https://www.fiorellard.com/tools/menopause-score",
  },
];

const steps = [
  {
    step: "01",
    emoji: "\u{1F4DE}",
    title: "We talk",
    description:
      "Tell me about your business and what you need the site to do.",
  },
  {
    step: "02",
    emoji: "\u{1F6E0}\uFE0F",
    title: "I build it",
    description: "You keep running your business while I do the work.",
  },
  {
    step: "03",
    emoji: "\u{1F680}",
    title: "You go live",
    description: "You approve it, and your site goes live.",
  },
];

const automations = [
  {
    title: "Scheduling",
    description: "Online booking, repeat jobs, and automatic reminders.",
  },
  {
    title: "Getting paid",
    description:
      "Invoices that go out on time, card payments, and late reminders.",
  },
  {
    title: "Follow-up",
    description:
      "Quick replies to new leads and review requests after the job.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-tint" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
              A website that brings in business.{" "}
              <span className="text-primary">
                Live in as little as 4 hours.
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              I build custom websites that help small businesses get more
              calls, leads, and sales. You work directly with me, and you own
              everything.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/book"
                className="btn-primary px-8 py-3.5 rounded-full text-base font-semibold shadow-lg shadow-primary/25"
              >
                Book a Free Call
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-3.5 rounded-full text-base font-semibold border border-border hover:bg-muted transition-colors"
              >
                See Pricing
              </Link>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Starting at $499, one time. Hosting and Care is optional.
            </p>
          </div>
        </div>
      </section>

      {/* Who I Build For */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Who I build for"
            description="Small businesses that need their website to bring in calls, bookings, or leads."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {audiences.map((item) => (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-border p-6 pl-8"
              >
                <div className="absolute left-0 top-6 w-1 h-8 bg-primary rounded-full" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 max-w-4xl mx-auto">
            {fitLists.map((list) => (
              <div key={list.title} className="px-2 md:px-8">
                <h3 className="text-base font-semibold text-foreground mb-4">
                  {list.title}
                </h3>
                <ul className="space-y-3">
                  {list.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <svg
                        className={`w-5 h-5 shrink-0 ${
                          list.good ? "text-primary" : "text-muted-foreground"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={list.good ? "M5 13l4 4L19 7" : "M6 18L18 6M6 6l12 12"}
                        />
                      </svg>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Different */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Pretty is easy. Effective is rare."
            description="Every site starts with one question: what should it do for your business?"
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {differentiators.map((item, i) => (
              <div
                key={item.title}
                className={`bg-white rounded-xl p-6 border border-border card-hover animate-fade-in-up animate-delay-${(i + 1) * 100}`}
              >
                <h3 className="flex items-center gap-2.5 text-lg font-semibold text-foreground mb-2">
                  <span className="text-primary shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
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

      {/* Portfolio Preview */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Recent builds"
            description="A look at what I've built."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {recentProjects.map((project) => (
              <div
                key={project.title}
                className="group bg-white rounded-2xl border border-border overflow-hidden card-hover"
              >
                <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                  <img src={project.screenshot} alt={project.title} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-3">
                    {project.category}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              View all projects
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Quizzes, scorecards, calculators */}
      <section className="py-20 sm:py-24 bg-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Turn visitors into leads with a quiz"
            description="People love finding out their score or their price. I build simple tools that give them an answer and give you their contact info."
          />
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 md:max-lg:max-w-xl mx-auto">
            {leadTools.map((item) => (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-border p-6 pl-8"
              >
                <div className="absolute left-0 top-6 w-1 h-8 bg-primary rounded-full" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            <span className="text-muted-foreground">
              Try ones I&apos;ve built:
            </span>
            {leadToolExamples.map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 font-semibold text-primary underline underline-offset-4 hover:text-primary-dark transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14">
            <div className="w-[220px] sm:w-[300px] aspect-square shrink-0 rounded-2xl overflow-hidden border border-border">
              <Image
                src="/mathias-dorr.png"
                alt="Mathias Dorr"
                width={1254}
                height={1254}
                sizes="(min-width: 640px) 300px, 220px"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                You&apos;ll work with me. Not a sales team.
              </h2>
              <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
                I&apos;m Mathias Dorr. I&apos;ve spent 10 years in customer
                experience, learning why people buy, why they leave, and what
                brings them back. I use that on every site I build.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                More about me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How it compares"
          />
          <div className="mt-16 overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 pr-6 text-sm font-semibold text-muted-foreground w-1/4">
                    &nbsp;
                  </th>
                  <th className="py-4 px-6 text-sm font-semibold text-muted-foreground">
                    Traditional Web Dev
                  </th>
                  <th className="py-4 px-6 text-sm font-semibold">
                    <span className="text-primary font-bold">4 Hour Website</span>
                  </th>
                  <th className="py-4 pl-6 text-sm font-semibold text-muted-foreground">
                    Wix / Squarespace
                  </th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  {
                    label: "Cost",
                    values: ["$3,000 - $10,000", "$499 to $1,999+", "From about $17/month"],
                  },
                  {
                    label: "Timeline",
                    values: ["6 - 8 weeks", "As little as 4 hours", "You build it yourself"],
                  },
                  {
                    label: "Custom Design",
                    values: ["Yes", "Yes", "Template-based"],
                  },
                  {
                    label: "Code Ownership",
                    values: ["Varies", "100% yours", "Platform-locked"],
                  },
                  {
                    label: "Ongoing Cost",
                    values: ["Hosting costs", "Hosting and Care, $199/year (optional)", "From about $17/month"],
                  },
                  {
                    label: "Who you deal with",
                    values: ["An agency team", "Me, from first call to launch", "No one. You build it."],
                  },
                ].map((row) => (
                  <tr key={row.label} className="border-b border-border/50">
                    <td className="py-4 pr-6 font-medium text-foreground">
                      {row.label}
                    </td>
                    <td className="py-4 px-6 text-muted-foreground">
                      {row.values[0]}
                    </td>
                    <td className="py-4 px-6 font-medium text-foreground bg-primary/5 rounded-lg">
                      {row.values[1]}
                    </td>
                    <td className="py-4 pl-6 text-muted-foreground">
                      {row.values[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Three simple steps"
          />
          <div className="mt-16 flex flex-col md:flex-row items-center md:items-start justify-center gap-4 md:gap-0">
            {steps.map((item, i) => (
              <div key={item.step} className="flex flex-col md:flex-row items-center">
                <div className="text-center max-w-xs">
                  <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary text-white mb-5 shadow-lg shadow-primary/25">
                    <span className="text-2xl font-bold">{item.step}</span>
                    <span className="absolute -bottom-1 -right-1 text-2xl">{item.emoji}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:flex items-center px-6 pt-4">
                    <svg className="w-10 h-10 text-primary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                )}
                {i < steps.length - 1 && (
                  <div className="md:hidden flex items-center py-3">
                    <svg className="w-8 h-8 text-primary/40 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="mt-12 text-center text-sm text-muted-foreground max-w-2xl mx-auto">
            The 4 hours start once I have your deposit, your photos, and your
            approved text.
          </p>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Simple pricing"
            description="One price for the build. You own everything."
          />
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 md:max-lg:max-w-xl mx-auto">
            <PricingCard
              name="Starter"
              price="$499"
              tagline="For a simple, professional site."
              delivery="Live in 4 hours"
              features={[
                "Up to 4 pages",
                "Looks great on phones",
                "Contact form that goes to your email",
                "You write the text, I polish it",
                "1 round of changes",
              ]}
            />
            <PricingCard
              name="Premium"
              price="$999"
              tagline="For businesses that want more leads."
              delivery="Live in 4 hours once you approve the text"
              popular
              features={[
                "Up to 8 pages",
                "Everything in Starter, plus I write the text for you",
                "Email signup connected to your list",
                "Google Analytics, so you can see your visitors",
                "2 rounds of changes",
              ]}
            />
            <PricingCard
              name="Advanced"
              price="From $1,999"
              tagline="For sites that do more."
              delivery="I'll give you the price and timeline before we start"
              features={[
                "Everything in Premium",
                "Payments or a small online store",
                "Booking and scheduling",
                "Customer logins",
                "Quizzes, scorecards, calculators, and automatic emails",
              ]}
            />
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              See full pricing details
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {/* Hosting and Care */}
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl border border-border p-8 sm:p-10 text-center">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                Hosting and Care
              </h3>
              <p className="mt-3 text-lg font-semibold text-primary">
                $199/year, optional
              </p>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">
                I take care of your website so you don&apos;t have to.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                First 30 days free
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Automation */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Want less busywork, too?"
            description="A website brings in the work. I can also help you spend less time managing it. We look at your week, find what eats up your time, and set up simple tools to handle it."
          />
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 md:max-lg:max-w-xl mx-auto">
            {automations.map((item) => (
              <div
                key={item.title}
                className="relative bg-white rounded-xl border border-border p-6 pl-8"
              >
                <div className="absolute left-0 top-6 w-1 h-8 bg-primary rounded-full" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Quoted separately, after we talk about how you work.
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
