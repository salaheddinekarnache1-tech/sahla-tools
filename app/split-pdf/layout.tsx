
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Split PDF Online Free – Extract PDF Pages | Sahla",
  description:
    "Split PDF files online for free with Sahla. Extract specific pages or page ranges from your PDF and download a new file quickly and securely. No upload required.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/split-pdf",
  },
  openGraph: {
    title: "Split PDF Online Free | Sahla",
    description:
      "Extract specific pages from your PDF files online for free. Fast, easy and private PDF splitting with Sahla.",
    url: "https://sahla-tools.vercel.app/split-pdf",
    siteName: "Sahla",
    type: "website",
  },
};

export default function SplitPdfLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
