import type { MetadataRoute } from "next";
import { RUBROS } from "./(home)/soluciones/rubros";

const SITE_URL = "https://piramidesoluciones.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const estaticas: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/productos`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/soluciones`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/clientes`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const rubros: MetadataRoute.Sitemap = RUBROS.map((r) => ({
    url: `${SITE_URL}/soluciones/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...estaticas, ...rubros];
}
