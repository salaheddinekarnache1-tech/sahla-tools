
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sahla-tools.vercel.app"),

  title: "Sahla – Free Online PDF & Image Tools",

  description:
    "Sahla offers free online PDF and image tools. Merge, split, compress and convert PDF files, resize and compress images, remove backgrounds, extract text with OCR, and more. Fast, easy and private.",

  applicationName: "Sahla",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Sahla – Free Online PDF & Image Tools",
    description:
      "Free online tools to edit PDF files and images. Convert, compress, merge, split, resize and process your files directly in your browser.",
    url: "/",
    siteName: "Sahla",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: [
      "Nv1BjErX5B2vVslJgusHEICYqK1-XldrfUZ4FonPzuM",
      "68P9u97kENHV60qZOY6tKOexzHjsvQ9w1ZZincLTIuQ",
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
