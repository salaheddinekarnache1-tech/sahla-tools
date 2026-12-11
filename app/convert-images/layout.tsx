
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Convert Images Online Free – JPG, PNG & WebP Converter | Sahla",
  description:
    "Convert images online for free with Sahla. Change JPG, PNG and WebP images to your preferred format, adjust image quality, and download your converted images. Fast and private browser-based conversion.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/convert-images",
  },
  openGraph: {
    title: "Convert Images Online Free | Sahla",
    description:
      "Convert JPG, PNG and WebP images online. Choose your output format, adjust quality, and download your images securely with Sahla.",
    url: "https://sahla-tools.vercel.app/convert-images",
    siteName: "Sahla",
    type: "website",
  },
};

export default function ConvertImagesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
