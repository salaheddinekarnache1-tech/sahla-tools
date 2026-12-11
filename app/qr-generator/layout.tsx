
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Free QR Code Generator Online – Create Custom QR Codes | Sahla",
  description:
    "Create QR codes online for free with Sahla. Generate QR codes for URLs and text, customize colors, size and error correction level, then download your QR code as a PNG image.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/qr-generator",
  },
  openGraph: {
    title: "Free QR Code Generator Online | Sahla",
    description:
      "Generate custom QR codes for links and text. Choose colors, adjust the size and download your QR code as a PNG image with Sahla.",
    url: "https://sahla-tools.vercel.app/qr-generator",
    siteName: "Sahla",
    type: "website",
  },
};

export default function QRGeneratorLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
