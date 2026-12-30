import Link from "next/link";

export default function FinalCta() {
  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gradient-bg rounded-3xl px-8 py-16 sm:px-16 sm:py-20 text-center text-white">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Let&apos;s talk about your business.
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
            Book a free 30-minute call. I&apos;ll tell you what I&apos;d build
            and what it would cost. If it&apos;s not a good fit, I&apos;ll tell
            you that too.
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
  );
}
