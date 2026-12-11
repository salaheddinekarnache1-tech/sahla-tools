
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Word to PDF Converter Online Free – DOCX to PDF | Sahla",
  description:
    "Convert Word DOCX documents to PDF online for free with Sahla. Preview your document and save it as a PDF directly from your browser. Private, easy and secure, with no server upload.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/word-to-pdf",
  },
  openGraph: {
    title: "Word to PDF Converter Online Free | Sahla",
    description:
      "Convert DOCX documents to PDF with Sahla. Preview your Word document and save it as a PDF using your browser's print dialog. Your files stay on your device.",
    url: "https://sahla-tools.vercel.app/word-to-pdf",
    siteName: "Sahla",
    type: "website",
  },
};

export default function WordToPdfLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
