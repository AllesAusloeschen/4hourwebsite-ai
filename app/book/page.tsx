"use client";

import { useState, type FormEvent } from "react";
import { contactEmail } from "../lib/contact";

const businessTypes = [
  "Local service",
  "Health or wellness",
  "Consultant or professional",
  "Online store",
  "New business",
  "Other",
];

const packages = ["Starter $499", "Premium $999", "Advanced from $1,999"];

export default function BookPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contactEmail}`,
        {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        }
      );
      // FormSubmit can answer 200 with success "false", so check both
      const result = await response.json();

      if (response.ok && String(result.success) === "true") {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="py-20 sm:py-24 gradient-bg-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              Let&apos;s talk about{" "}
              <span className="gradient-text">your business</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Book a free 30-minute call, or fill out the form and I&apos;ll
              get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Calendly */}
            <div>
              <iframe
                src="https://calendly.com/mathias-4hourwebsite/30min?hide_gdpr_banner=1"
                width="100%"
                height="700"
                frameBorder="0"
                title="Book a free 30-minute call"
                className="rounded-2xl border border-border"
              />
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Prefer to write?
              </h2>

              {status === "success" ? (
                <div className="rounded-2xl bg-green-50 border border-green-200 p-8 text-center">
                  <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-base font-semibold text-green-900">
                    Thanks, I got it. I&apos;ll get back to you within 24
                    hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="hidden"
                    name="_subject"
                    value="New inquiry from 4hourwebsite.ai"
                  />
                  <input type="hidden" name="_template" value="table" />
                  {/* Spam trap: people never see this field */}
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="Name"
                      required
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="Jane Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="Phone"
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="business"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Business name *
                    </label>
                    <input
                      type="text"
                      id="business"
                      name="Business name"
                      required
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                      placeholder="Acme Co."
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="businessType"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      What kind of business is it?
                    </label>
                    <select
                      id="businessType"
                      name="Kind of business"
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="">Select one</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="websiteGoal"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      What do you need your website to do? *
                    </label>
                    <textarea
                      id="websiteGoal"
                      name="What the website should do"
                      required
                      rows={3}
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="package"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Which package are you thinking about?
                    </label>
                    <select
                      id="package"
                      name="Package"
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="Not sure yet">Not sure yet</option>
                      {packages.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="likedSites"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Any websites you like? (optional)
                    </label>
                    <textarea
                      id="likedSites"
                      name="Websites they like"
                      rows={2}
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="timeDrain"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      What takes up too much of your time? (optional)
                    </label>
                    <textarea
                      id="timeDrain"
                      name="What takes up too much time"
                      rows={2}
                      className="w-full rounded-xl border border-border px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-4">
                      <p className="text-sm text-red-700">
                        Something went wrong. Please try again or email me at{" "}
                        <a
                          href={`mailto:${contactEmail}`}
                          className="font-semibold underline"
                        >
                          {contactEmail}
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full btn-primary py-3.5 rounded-full font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "submitting"
                      ? "Sending..."
                      : "Send"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
