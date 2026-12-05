
import type { MetadataRoute } from "next";

const BASE_URL = "https://sahla-tools.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/compress-images",
    "/convert-images",
    "/images-to-pdf",
    "/merge-pdf",
    "/ocr",
    "/pdf-compress",
    "/qr-generator",
    "/remove-background",
    "/resize-images",
    "/rotate-pdf",
    "/split-pdf",
    "/word-to-pdf",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
