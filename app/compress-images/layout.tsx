
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Compress Images Online Free – Reduce Image Size | Sahla",
  description:
    "Compress images online for free with Sahla. Reduce JPG, PNG and WebP image sizes, adjust image quality, and download smaller images. Fast, secure and browser-based image compression.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/compress-images",
  },
  openGraph: {
    title: "Compress Images Online Free | Sahla",
    description:
      "Reduce image file sizes online. Compress JPG and PNG images to WebP or JPG, adjust quality, and download optimized images with Sahla.",
    url: "https://sahla-tools.vercel.app/compress-images",
    siteName: "Sahla",
    type: "website",
  },
};

export default function CompressImagesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}