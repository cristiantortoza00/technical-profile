import { projects } from "@data/projects";

export function GET() {
  const base = "https://cv.cristiantortoza.com";
  const urls = ["/", "/profile.json", "/ai-profile.json", ...projects.map((project) => `/cases/${project.slug}`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((url) => `  <url><loc>${base}${url}</loc></url>`).join("\n")}\n</urlset>`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
