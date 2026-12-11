
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Resize Images Online Free – Change Image Dimensions | Sahla",
  description:
    "Resize images online for free with Sahla. Change image width and height, maintain aspect ratio, and export images in JPG, PNG or WebP. Fast, easy and private browser-based image resizing.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/resize-images",
  },
  openGraph: {
    title: "Resize Images Online Free | Sahla",
    description:
      "Easily resize JPG, PNG and WebP images. Set custom dimensions, preserve aspect ratio, choose your output format, and download resized images with Sahla.",
    url: "https://sahla-tools.vercel.app/resize-images",
    siteName: "Sahla",
    type: "website",
  },
};

export default function ResizeImagesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
