
import type { Metadata } from "next";
import MergePdfClient from "./MergePdfClient";

export const metadata: Metadata = {
  title: "Merge PDF Online Free – Combine PDF Files | Sahla",
  description:
    "Merge PDF files online for free with Sahla. Combine multiple PDF documents into one file, arrange their order, and download your merged PDF securely.",
  alternates: {
    canonical: "https://sahla-tools.netlify.app/merge-pdf",
  },
  openGraph: {
    title: "Merge PDF Online Free | Sahla",
    description:
      "Combine multiple PDF files into one document online. Arrange your files and merge them easily with Sahla.",
    url: "https://sahla-tools.netlify.app/merge-pdf",
    siteName: "Sahla",
    type: "website",
  },
};

export default function Page() {
  return <MergePdfClient />;
}
