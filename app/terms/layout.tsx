
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms of Service – Sahla Online Tools",
  description:
    "Read the terms and conditions for using Sahla's free online PDF and image tools, including acceptable use, file ownership, service availability and disclaimers.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/terms",
  },
  openGraph: {
    title: "Terms of Service – Sahla",
    description:
      "Learn about the terms and conditions for using Sahla online tools.",
    url: "https://sahla-tools.vercel.app/terms",
    siteName: "Sahla",
    type: "website",
  },
};

export default function TermsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
