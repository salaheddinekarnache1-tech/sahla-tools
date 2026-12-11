
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Images to PDF Online Free – Convert JPG, PNG to PDF | Sahla",
  description:
    "Convert images to PDF online for free with Sahla. Combine JPG, PNG and WebP images into one PDF document, arrange their order, and download your PDF securely. No server upload required.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/images-to-pdf",
  },
  openGraph: {
    title: "Images to PDF Converter Online Free | Sahla",
    description:
      "Turn JPG, PNG and WebP images into a single PDF file. Arrange your images and convert them to PDF quickly and privately with Sahla.",
    url: "https://sahla-tools.vercel.app/images-to-pdf",
    siteName: "Sahla",
    type: "website",
  },
};

export default function ImagesToPdfLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
