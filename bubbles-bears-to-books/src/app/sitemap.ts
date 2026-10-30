import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { locations } from "@/lib/locations";
import { programs } from "@/lib/programs";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/why-us/", "/about/", "/programs/", "/locations/",
    "/book-a-tour/", "/classroom-finder/", "/tuition/", "/parent-resources/",
    "/faq/", "/contact/", "/privacy/", "/accessibility/", "/safety/",
    ...programs.map((program) => `/programs/${program.slug}/`),
    ...locations.map((location) => `/locations/${location.slug}/`),
    "/locations/cranberry/",
  ];

  return paths.map((path) => ({
    url: new URL(path, `${site.url.replace(/\/$/, "")}/`).toString(),
  }));
}
