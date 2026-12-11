
import type { MetadataRoute } from "next";

const BASE_URL = "https://sahla-tools.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    // Homepage
    "",

    // PDF Tools
    "/merge-pdf",
    "/split-pdf",
    "/rotate-pdf",
    "/pdf-compress",
    "/images-to-pdf",
    "/word-to-pdf",

    // Image Tools
    "/compress-images",
    "/convert-images",
    "/resize-images",
    "/remove-background",
    "/ocr",

    // Other Tools
    "/qr-generator",

    // Important Pages
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
  }));
}
