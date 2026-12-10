import type { MetadataRoute } from "next";
import { services } from "@/lib/site";
import { industries } from "@/lib/site";
import { projects, portfolioCategories } from "@/lib/portfolio";
import { insights, insightCategories, categorySlug } from "@/lib/insights";
import { serviceUrl, subservices } from "@/lib/service-catalogue";
import { contact } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { const base = contact.websiteUrl; return ["", "/about", "/services", "/startups", "/industries", "/portfolio", "/contact", "/insights", "/locations/visakhapatnam", "/privacy", "/terms", "/cookies", ...services.map(s=>`/services/${s.slug}`),...subservices.map(serviceUrl),...industries.map(i=>`/industries/${i.slug}`),...portfolioCategories.map(c=>`/portfolio/${c.slug}`),...projects.map(p=>`/portfolio/${p.slug}`),...insightCategories.map(c=>`/insights/category/${categorySlug(c)}`),...insights.map(i=>`/insights/${i.slug}`)].map(path=>({ url: `${base}${path}/`, changeFrequency: path ? "monthly" : "weekly", priority: path ? 0.7 : 1 })); }
