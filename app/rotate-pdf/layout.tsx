
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Rotate PDF Online Free – Rotate & Reorder PDF Pages | Sahla",
  description:
    "Rotate PDF pages online for free with Sahla. Turn pages left or right, rearrange their order, and download your updated PDF quickly and securely. No upload required.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/rotate-pdf",
  },
  openGraph: {
    title: "Rotate PDF Online Free | Sahla",
    description:
      "Easily rotate and rearrange PDF pages online for free. Adjust page orientation and order, then download your updated PDF with Sahla.",
    url: "https://sahla-tools.vercel.app/rotate-pdf",
    siteName: "Sahla",
    type: "website",
  },
};

export default function RotatePdfLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
