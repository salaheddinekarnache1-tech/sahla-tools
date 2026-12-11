
import type { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: "Privacy Policy | Sahla",
  description:
    "Read Sahla's privacy policy to understand how your information and files are handled when using our free online tools.",
  alternates: {
    canonical: "https://sahla-tools.vercel.app/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Sahla",
    description:
      "Learn how Sahla handles your privacy, files, browser preferences and third-party services.",
    url: "https://sahla-tools.vercel.app/privacy-policy",
    siteName: "Sahla",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
