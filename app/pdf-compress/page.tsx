
import type { Metadata } from "next";
import CompressPdfClient from "./CompressPdfClient";

export const metadata: Metadata = {
  title: "Compress PDF Online Free – Reduce PDF Size | Sahla",
  description:
    "Compress PDF files online with Sahla. Reduce PDF file size, choose your compression level, and download a smaller PDF. Your files stay in your browser.",
  alternates: {
    canonical: "https://sahla-tools.netlify.app/pdf-compress",
  },
  openGraph: {
    title: "Compress PDF Online Free | Sahla",
    description:
      "Reduce PDF file size online with adjustable compression levels. Simple and private PDF compression with Sahla.",
    url: "https://sahla-tools.netlify.app/pdf-compress",
    siteName: "Sahla",
    type: "website",
  },
};

export default function Page() {
  return <CompressPdfClient />;
}
