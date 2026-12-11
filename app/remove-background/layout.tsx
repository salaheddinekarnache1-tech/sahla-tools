
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Remove Image Background Online Free – AI Background Remover | Sahla",
  description:
    "Remove image backgrounds online for free with Sahla AI Background Remover. Turn JPG, PNG and WebP images into transparent PNG files. Process images directly in your browser without uploading them to a server.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/remove-background",
  },
  openGraph: {
    title: "AI Background Remover Online Free | Sahla",
    description:
      "Remove backgrounds from images with AI and download transparent PNG files. Fast, simple and browser-based background removal with Sahla.",
    url: "https://sahla-tools.vercel.app/remove-background",
    siteName: "Sahla",
    type: "website",
  },
};

export default function RemoveBackgroundLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
