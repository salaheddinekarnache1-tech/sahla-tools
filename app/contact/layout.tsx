
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Contact Sahla – Get Help and Support",
  description:
    "Contact Sahla for technical support, feedback, suggestions or general inquiries about our free online PDF and image tools.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Sahla",
    description:
      "Get in touch with Sahla for support, feedback and general inquiries.",
    url: "https://sahla-tools.vercel.app/contact",
    siteName: "Sahla",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
