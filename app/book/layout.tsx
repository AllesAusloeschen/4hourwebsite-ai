import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Call",
  description:
    "Book a free 30-minute call about your website.",
  openGraph: {
    type: "website",
    url: "/book",
    siteName: "4HourWebsite.ai",
    title: "Book a Free Call | 4HourWebsite.ai",
    description:
      "Book a free 30-minute call about your website.",
  },
  twitter: {
    card: "summary",
    title: "Book a Free Call | 4HourWebsite.ai",
    description:
      "Book a free 30-minute call about your website.",
  },
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
