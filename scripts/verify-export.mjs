import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const htmlFiles = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(target);
    else if (entry.name.endsWith(".html")) htmlFiles.push(target);
  }
}
await walk(root);
const missing = new Set();
const suspicious = [];
const seoIssues = [];
const titles = new Map();
const descriptions = new Map();
const indexableUrls = new Set();
const assetPaths = new Set();
const homeHtml = await readFile(path.join(root, "index.html"), "utf8");
const siteUrl = (homeHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1] || "https://clientoza.in/").replace(/\/$/, "");
let links = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const relative = path.relative(root, file).replaceAll(path.sep, "/");
  if (html.includes("\u00e2\u20ac") || html.includes("\u00c2\u00b7") || html.includes("\u00e2\u2020")) suspicious.push(relative);
  if (relative !== "404.html" && relative !== "404/index.html" && !relative.startsWith("_not-found/")) {
    const route = relative === "index.html" ? "/" : `/${relative.replace(/\/index\.html$/, "")}/`;
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/ )?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/ )?.[1];
    const h1Count = [...html.matchAll(/<h1(?:\s|>)/g)].length;
    if (!title || !description) seoIssues.push(`${relative}: missing title or description`);
    if (title && titles.has(title)) seoIssues.push(`${relative}: duplicate title with ${titles.get(title)}`);
    if (title) titles.set(title, relative);
    if (description && descriptions.has(description)) seoIssues.push(`${relative}: duplicate description with ${descriptions.get(description)}`);
    if (description) descriptions.set(description, relative);
    if (route !== "/thank-you/" && canonical !== `${siteUrl}${route}`) seoIssues.push(`${relative}: canonical ${canonical || "missing"}`);
    if (route !== "/thank-you/") indexableUrls.add(`${siteUrl}${route}`);
    if (h1Count !== 1) seoIssues.push(`${relative}: ${h1Count} H1 headings`);
    if (route === "/thank-you/" && !/<meta name="robots" content="noindex/.test(html)) seoIssues.push(`${relative}: missing noindex`);
    if (route !== "/thank-you/" && /<meta name="robots" content="noindex/.test(html)) seoIssues.push(`${relative}: unexpected noindex`);
    if (route !== "/thank-you/") {
      const social = Object.fromEntries([...html.matchAll(/<meta (?:property|name)="((?:og:|twitter:)[^"]+)" content="([^"]*)"/g)].map(match => [match[1], match[2]]));
      if (social["og:url"] !== canonical) seoIssues.push(`${relative}: social URL does not match canonical`);
      for (const key of ["og:title", "og:description", "og:site_name", "og:image", "twitter:title", "twitter:description", "twitter:image"]) {
        if (!social[key]) seoIssues.push(`${relative}: missing ${key}`);
      }
      if (route !== "/" && (social["og:title"] === "Clientoza Digital" || social["twitter:title"] === "Clientoza Digital")) seoIssues.push(`${relative}: generic social title`);
      for (const key of ["og:image", "twitter:image"]) {
        const imageUrl = social[key];
        if (imageUrl?.endsWith(".svg")) seoIssues.push(`${relative}: ${key} needs a raster image for sharing`);
        if (imageUrl?.startsWith(`${siteUrl}/`)) assetPaths.add(new URL(imageUrl).pathname);
      }
    }
    const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => {
      try { return JSON.parse(match[1]); } catch { seoIssues.push(`${relative}: invalid JSON-LD`); return null; }
    }).filter(Boolean);
    if (!schema.some(item => item["@type"] === "Organization") || !schema.some(item => item["@type"] === "WebSite")) seoIssues.push(`${relative}: missing global schema`);
    if (schema.some(item => item["@type"] === "LocalBusiness")) seoIssues.push(`${relative}: unsupported LocalBusiness schema`);
    if (route.startsWith("/services/") && route !== "/services/" && !schema.some(item => item["@type"] === "Service")) seoIssues.push(`${relative}: missing Service schema`);
    if (route === "/locations/visakhapatnam/" && (!schema.some(item => item["@type"] === "Service") || !schema.some(item => item["@type"] === "BreadcrumbList"))) seoIssues.push(`${relative}: missing local schema`);
    for (const match of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(match[0])) seoIssues.push(`${relative}: image without alt text`);
  }
  for (const match of html.matchAll(/<(?:img|script|link)\b[^>]*>/g)) {
    const tag = match[0];
    const asset = tag.match(/\b(?:src|href)="(\/[^"?#]*)(?:[?#][^"]*)?"/)?.[1];
    if (asset && !asset.startsWith("//") && (tag.startsWith("<img") || tag.startsWith("<script") || /rel="(?:stylesheet|icon|apple-touch-icon|preload|modulepreload)"/.test(tag))) assetPaths.add(asset);
  }
  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const href = match[1];
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    links++;
    const pathname = decodeURIComponent(href.split(/[?#]/, 1)[0]);
    if (!pathname) continue;
    const target = path.join(root, pathname.replace(/^\/+/, ""), pathname.endsWith("/") || !path.extname(pathname) ? "index.html" : "");
    try { if (!(await stat(target)).isFile()) missing.add(`${path.relative(root, file)} -> ${href}`); }
    catch { missing.add(`${path.relative(root, file)} -> ${href}`); }
  }
}
for (const asset of assetPaths) {
  const target = path.resolve(root, `.${decodeURIComponent(asset)}`);
  if (!target.startsWith(`${root}${path.sep}`)) { seoIssues.push(`asset outside export: ${asset}`); continue; }
  try { if (!(await stat(target)).isFile()) seoIssues.push(`missing asset: ${asset}`); }
  catch { seoIssues.push(`missing asset: ${asset}`); }
}
const servicePages = htmlFiles.filter(file => path.relative(root, file).split(path.sep)[0] === "services" && path.relative(root, file).split(path.sep).length === 4).length;
const contactHtml = await readFile(path.join(root, "contact", "index.html"), "utf8");
const businessEmail = contactHtml.match(/mailto:([^"\s]+)/)?.[1];
const whatsapp = contactHtml.match(/https:\/\/wa\.me\/(\d{10,15})/)?.[1];
for (const field of ["name", "email", "phone", "company", "website", "service", "budget", "message", "consent", "_honey"]) {
  if (!contactHtml.includes(`name="${field}"`)) seoIssues.push(`contact form: missing ${field} field`);
}
if (!businessEmail || !whatsapp) seoIssues.push("contact page: missing email or WhatsApp action");
if ((!businessEmail || !contactHtml.includes(`https://formsubmit.co/ajax/${businessEmail}`)) && !contactHtml.includes("https://api.web3forms.com/submit")) seoIssues.push("contact form: missing hosted endpoint");
const sitemapXml = await readFile(path.join(root, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (sitemapUrls.length !== indexableUrls.size || new Set(sitemapUrls).size !== sitemapUrls.length) seoIssues.push("sitemap: count mismatch or duplicate URLs");
for (const url of indexableUrls) if (!sitemapUrls.includes(url)) seoIssues.push(`sitemap: missing ${url}`);
for (const url of sitemapUrls) if (!indexableUrls.has(url)) seoIssues.push(`sitemap: unexpected ${url}`);
const robots = await readFile(path.join(root, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) seoIssues.push("robots: missing matching sitemap URL");
console.log(`Checked ${htmlFiles.length} HTML pages, ${links} internal links and ${assetPaths.size} assets. Nested service pages: ${servicePages}. Sitemap URLs: ${sitemapUrls.length}.`);
if (missing.size) console.error(`Missing links:\n${[...missing].slice(0, 30).join("\n")}`);
if (suspicious.length) console.error(`Text encoding needs review: ${suspicious.slice(0, 30).join(", ")}`);
if (seoIssues.length) console.error(`SEO issues (${seoIssues.length}):\n${seoIssues.slice(0, 40).join("\n")}`);
if (servicePages !== 100 || missing.size || suspicious.length || seoIssues.length) process.exitCode = 1;
