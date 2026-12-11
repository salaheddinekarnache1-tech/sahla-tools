
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "About Sahla – Free Online PDF and Image Tools",
  description:
    "Learn about Sahla, a free online platform offering simple tools for PDF files, image editing, OCR and QR code generation.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/about",
  },
  openGraph: {
    title: "About Sahla",
    description:
      "Discover Sahla and its collection of free online PDF and image tools.",
    url: "https://sahla-tools.vercel.app/about",
    siteName: "Sahla",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
