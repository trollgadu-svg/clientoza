import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const xml = await readFile("out/sitemap.xml", "utf8");
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
if (!urls.length) throw new Error("No sitemap routes found. Run npm run build first.");

const groups = new Map();
for (const url of urls) {
  const pathname = new URL(url).pathname;
  const section = pathname === "/" ? "Core pages" : pathname.split("/")[1];
  const file = join("out", ...pathname.split("/").filter(Boolean), "index.html");
  const html = await readFile(file, "utf8");
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
    ?.replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/ \| Clientoza Digital$/, "")
    .trim();
  if (!title) throw new Error(`Missing title: ${pathname}`);
  if (!groups.has(section)) groups.set(section, []);
  groups.get(section).push({ pathname, title });
}

const order = ["Core pages", "services", "industries", "portfolio", "insights", "locations", "contact", "about", "privacy", "terms", "cookies"];
const labels = { services: "Services", industries: "Industries", portfolio: "Portfolio", insights: "Insights", locations: "Locations", contact: "Contact", about: "About", privacy: "Privacy", terms: "Terms", cookies: "Cookies" };
const lines = [
  "# Clientoza Digital route catalogue",
  "",
  `Generated from the production sitemap and exported HTML. ${urls.length} indexable routes.`,
  "",
  "URLs use the configured production origin `https://clientoza.in`. The routes below have trailing slashes.",
  "",
];
for (const key of order) {
  const entries = groups.get(key);
  if (!entries?.length) continue;
  lines.push(`## ${labels[key] || key} (${entries.length})`, "");
  for (const { pathname, title } of entries) lines.push(`- \`${pathname}\` - ${title}`);
  lines.push("");
}
lines.push("The generated `404.html` and `/thank-you/` are intentionally excluded from the sitemap and search index.", "");
await writeFile("ROUTE_CATALOGUE.md", lines.join("\n"));
console.log(`Wrote ROUTE_CATALOGUE.md with ${urls.length} indexable routes.`);
