import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://growwhats.com";
  const routes = [
    "",
    "/email-marketing",
    "/whatsapp-marketing",
    "/marketing-automation",
    "/ai-marketing-assistant",
    "/marketing-analytics",
    "/solutions",
    "/solutions/ecommerce",
    "/solutions/education",
    "/solutions/agencies",
    "/solutions/small-business",
    "/solutions/professional-services",
    "/pricing",
    "/resources",
    "/resources/blog",
    "/about",
    "/contact",
    "/start-free",
    "/signin",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-11-27"),
    changeFrequency: route === "" || route === "/resources/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/solutions/") ? 0.8 : 0.85,
  }));
}
