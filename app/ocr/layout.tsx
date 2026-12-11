
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Image to Text OCR Online Free – Extract Text from Images | Sahla",
  description:
    "Extract text from images online for free with Sahla OCR. Recognize Arabic, English and French text from JPG, PNG, WebP and BMP images. Edit, copy and download extracted text securely in your browser.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/ocr",
  },
  openGraph: {
    title: "Image to Text OCR Online Free | Sahla",
    description:
      "Convert images into editable text with free online OCR. Extract Arabic, English and French text, then copy or download your results with Sahla.",
    url: "https://sahla-tools.vercel.app/ocr",
    siteName: "Sahla",
    type: "website",
  },
};

export default function OCRLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
