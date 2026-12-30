import type { Metadata } from "next";
import FinalCta from "../components/FinalCta";
import SectionHeading from "../components/SectionHeading";
import PricingCard from "../components/PricingCard";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Custom websites from $499. One price for the build, optional Hosting and Care at $199 a year, and you own everything.",
  openGraph: {
    type: "website",
    url: "/pricing",
    siteName: "4HourWebsite.ai",
    title: "Pricing | 4HourWebsite.ai",
    description:
      "Custom websites from $499. One price for the build, optional Hosting and Care at $199 a year, and you own everything.",
  },
  twitter: {
    card: "summary",
    title: "Pricing | 4HourWebsite.ai",
    description:
      "Custom websites from $499. One price for the build, optional Hosting and Care at $199 a year, and you own everything.",
  },
};

const faqs = [
  {
    question: "Is it really done in 4 hours?",
    answer:
      "Starter and Premium sites are. The clock starts once I have your deposit, your photos, and your approved text. Advanced sites take longer, and I'll give you a timeline first.",
  },
  {
    question: "What if I don't like it?",
    answer:
      "You see it before it goes live. Starter includes one round of changes and Premium includes two.",
  },
  {
    question: "Are there any ongoing costs?",
    answer:
      "Your domain name is usually $10 to $15 a year. If you want me to look after your site, Hosting and Care is $199 a year after the first 30 days. If you'd rather host it yourself, you'd pay your hosting company directly. If you use outside tools like Shopify or Mailchimp, you pay them directly too.",
  },
  {
    question: "What if I need changes later?",
    answer:
      "Just send me a message. Small updates are $25 each. For anything bigger, I'll give you a price first.",
  },
  {
    question: "Will the site need updates over time?",
    answer:
      "Yes, security updates from time to time. Hosting and Care covers them, so you don't have to think about it.",
  },
  {
    question: "Do I own my website?",
    answer:
      "Yes, all of it. You can move it or hand it to another developer anytime.",
  },
  {
    question: "Do you build online stores?",
    answer:
      "Yes. If you sell a few products or services, that's part of Advanced. If you need inventory, shipping, and a larger catalog, I'll recommend Shopify and give you a separate quote.",
  },
  {
    question: "Can you connect the tools I already use?",
    answer:
      "Most likely. I work with Stripe, PayPal, Mailchimp, MailerLite, Calendly, Google Analytics, and more. Tell me what you use and I'll let you know before we start.",
  },
  {
    question: "Can you add a quiz or calculator to my current website?",
    answer:
      "Usually, yes. Tell me what you want it to do and send me a link to your site. I'll give you a price first.",
  },
  {
    question: "Do you use AI?",
    answer:
      "Yes. AI tools help me build faster, which keeps your price down. I plan every site, check the work, and stay your one point of contact.",
  },
];

const careIncludes = [
  "Hosting",
  "Security updates",
  "Regular checks that your site and contact form are working",
  "Repairs if something stops working",
  "First 30 days free",
];

const notIncluded = [
  {
    label: "Logo design",
    text: "Bring your own, or I can refer a designer.",
  },
  {
    label: "Photos",
    text: "Yours work best. I can use free stock photos until you have some.",
  },
  {
    label: "Your domain name",
    text: "Usually $10 to $15 a year.",
  },
  {
    label: "Other tools",
    text: "You pay providers like Stripe, Shopify, or Mailchimp directly.",
  },
  { label: "Ads, blog posts, and ongoing SEO" },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24 bg-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Simple <span className="text-primary">pricing</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              One price for the build. You own everything.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-xl lg:max-w-5xl mx-auto">
            <PricingCard
              headingLevel="h2"
              name="Starter"
              price="$499"
              tagline="For a simple, professional site."
              delivery="Live in 4 hours"
              features={[
                "Up to 4 pages",
                "Looks great on phones",
                "Contact form that goes to your email",
                "Basic Google setup",
                "You write the text, I polish it",
                "1 round of changes",
              ]}
            />
            <PricingCard
              headingLevel="h2"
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
                "Advanced Google setup",
                "2 rounds of changes",
              ]}
            />
            <PricingCard
              headingLevel="h2"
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
                "Connections to the other tools you use",
              ]}
            />
          </div>
          <p className="mt-12 text-center text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Half to start, half when you approve the site. Pay by card, Zelle,
            or check. If I made a mistake, I fix it free. Your deposit is
            refundable until I start building.
          </p>
          <p className="mt-4 text-center text-base text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Need a full online store? I build those on Shopify, too. Tell me
            what you sell and I&apos;ll give you a price.
          </p>
        </div>
      </section>

      {/* Hosting and Care */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border-2 border-foreground p-8 sm:p-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center">
              Hosting and Care
            </h2>
            <p className="mt-4 text-center">
              <span className="text-4xl font-bold tracking-tight">$199</span>
              <span className="text-muted-foreground">/year, optional</span>
            </p>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed text-center">
              I take care of your website so you don&apos;t have to.
            </p>
            <ul className="mt-8 space-y-3 max-w-md mx-auto">
              {careIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm">
                  <svg
                    className="w-5 h-5 shrink-0 mt-0.5 text-primary"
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
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base text-foreground leading-relaxed text-center">
              Need something changed? Small updates are $25 each, like a new
              photo, new hours, new prices, or a text edit. For anything
              bigger, I&apos;ll give you a price first.
            </p>
            <p className="mt-6 text-xs text-muted-foreground leading-relaxed text-center max-w-[60ch] mx-auto">
              Prefer to take care of it yourself? You own the site, and
              I&apos;ll hand over the files. Repairs don&apos;t cover changes
              made by someone else or problems with outside tools. Cancel
              before your next renewal and you won&apos;t be charged again.
            </p>
          </div>

          {/* Automation Setup */}
          <div className="mt-20 max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Automation Setup
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Scheduling, invoices, reminders, and follow-up, set up for you
              using tools made for your type of business. I&apos;ll quote the
              setup after we talk.
            </p>
          </div>

          {/* What's not included */}
          <div className="mt-20 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl border border-border p-8 sm:p-10">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
                What&apos;s not included
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Honest expectations. These aren&apos;t in the build price - some you may not need, some you&apos;ll source separately. I&apos;ll flag any of these on the intake call if your project requires them.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                {notIncluded.map((item) => (
                  <li key={item.label} className="flex gap-2">
                    <span className="text-foreground">·</span>
                    <span>
                      <strong className="text-foreground">
                        {item.label}
                        {item.text && ":"}
                      </strong>
                      {item.text && ` ${item.text}`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 bg-muted">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Frequently asked questions"
            description="Everything you need to know before booking."
          />
          <div className="mt-16 space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-white rounded-xl border border-border p-6"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-3 text-base text-muted-foreground leading-relaxed max-w-[62ch]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
