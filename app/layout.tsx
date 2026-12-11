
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
  title: "Sahla – Free Online PDF & Image Tools",
  description:
    "Sahla provides free online tools to convert, compress, merge, split and edit PDF files and images easily.",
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
