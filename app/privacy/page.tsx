import type { Metadata } from "next";
import { contactEmail } from "../lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What 4HourWebsite.ai collects, why, and which services it uses.",
  openGraph: {
    type: "website",
    url: "/privacy",
    siteName: "4HourWebsite.ai",
    title: "Privacy Policy | 4HourWebsite.ai",
    description:
      "What 4HourWebsite.ai collects, why, and which services it uses.",
  },
};

const services = [
  {
    name: "Formspree",
    text: "Receives and stores what you enter in the form, and emails it to me.",
    href: "https://formspree.io/legal/privacy-policy/",
  },
  {
    name: "Gmail",
    text: "Holds the messages that come from the form.",
    href: "https://policies.google.com/privacy",
  },
  {
    name: "Zoho Mail",
    text: "Holds email sent to my 4hourwebsite.ai address.",
    href: "https://www.zoho.com/privacy.html",
  },
  {
    name: "Calendly",
    text: "Runs the calendar on the booking page. If you book a call, Calendly collects the details you enter. It may also use its own cookies.",
    href: "https://calendly.com/legal/privacy-notice",
  },
  {
    name: "Google Tag Manager",
    text: "Loads on every page, so Google receives basic technical details such as your IP address. I don't have any analytics or advertising tools turned on in it right now.",
    href: "https://policies.google.com/privacy",
  },
  {
    name: "Vercel",
    text: "Hosts this website and handles technical details such as your IP address and browser type to deliver the pages.",
    href: "https://vercel.com/legal/privacy-policy",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="py-20 sm:py-24 gradient-bg-subtle">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Privacy <span className="gradient-text">Policy</span>
          </h1>
          <p className="mt-6 text-sm text-muted-foreground">
            Last updated December 30, 2026
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-base text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
              What you send me
            </h2>
            <p>
              If you fill out the form on the booking page, I get your name,
              email, business name, and what you need your website to do. I
              also get anything else you choose to add: your phone number, the
              kind of business, the package you&apos;re thinking about,
              websites you like, and what takes up too much of your time.
            </p>
            <p className="mt-4">
              I use it to reply to you and talk about your project.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
              Services this site uses
            </h2>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <strong className="text-foreground">{service.name}:</strong>{" "}
                  {service.text}{" "}
                  <a
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-primary hover:text-primary-dark transition-colors"
                  >
                    {service.name} privacy policy
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
              Cookies
            </h2>
            <p>
              This site&apos;s own code doesn&apos;t set any cookies. The
              Calendly calendar on the booking page may set its own.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground mb-4">
              Questions
            </h2>
            <p>
              Email me at{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="font-semibold text-primary hover:text-primary-dark transition-colors"
              >
                {contactEmail}
              </a>{" "}
              with any question about this policy or the information you sent
              me.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
