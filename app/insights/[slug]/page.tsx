import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { InsightCard } from "@/components/insight-card";
import { categorySlug, insightAuthor, insightContentDate, insights } from "@/lib/insights";
import { contact, services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return insights.map(i => ({ slug: i.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insights.find(i => i.slug === slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt, alternates: { canonical: `/insights/${slug}/` }, openGraph: { type: "article", title: article.title, description: article.excerpt, images: [{ url: `/insights/${slug}.svg`, alt: `${article.title} article cover` }], publishedTime: article.publishedAt || insightContentDate, modifiedTime: article.updatedAt || article.publishedAt || insightContentDate } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = insights.find(i => i.slug === slug);
  if (!article) notFound();
  const published = article.publishedAt || insightContentDate;
  const updated = article.updatedAt || published;
  const formatDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const related = insights.filter(i => i.slug !== slug && (i.category === article.category || i.relatedServices.some(s => article.relatedServices.includes(s)))).slice(0, 2);
  const breadcrumb = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${contact.websiteUrl}/` }, { "@type": "ListItem", position: 2, name: "Insights", item: `${contact.websiteUrl}/insights/` }, { "@type": "ListItem", position: 3, name: article.title, item: `${contact.websiteUrl}/insights/${slug}/` }] };
  const structuredArticle = { "@context": "https://schema.org", "@type": "Article", headline: article.title, description: article.excerpt, image: `${contact.websiteUrl}/insights/${slug}.svg`, author: { "@type": "Organization", name: article.author || insightAuthor }, publisher: { "@type": "Organization", name: "Clientoza Digital" }, datePublished: published, dateModified: updated, mainEntityOfPage: `${contact.websiteUrl}/insights/${slug}/` };
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredArticle) }}/>
    <section className="page-hero"><div className="container article-hero"><nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/insights">Insights</Link><span>/</span><span aria-current="page">{article.title}</span></nav><Link className="section-kicker" href={`/insights/category/${categorySlug(article.category)}`}>{article.category.toUpperCase()}</Link><h1>{article.title}</h1><p>{article.excerpt}</p><div className="article-meta"><span>By {article.author || insightAuthor}</span><span>Published <time dateTime={published}>{formatDate(published)}</time></span><span>Updated <time dateTime={updated}>{formatDate(updated)}</time></span><span>{article.readTime}</span></div></div></section>
    <div className="article-cover container"><Image src={`/insights/${slug}.svg`} alt={`${article.title} article cover`} width={1200} height={675} priority/></div>
    <article className="section"><div className="container article-layout"><div className="article-content">{article.sections.map(section => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map(p => <p key={p}>{p}</p>)}</section>)}</div><aside className="article-sidebar"><span className="section-kicker">RELATED SERVICES</span>{article.relatedServices.map(id => { const service = services.find(s => s.slug === id); return service ? <Link key={id} href={`/services/${id}`}>{service.title}<ArrowUpRight size={16}/></Link> : null; })}<Link className="button button-primary" href="/contact">Discuss Your Project</Link></aside></div></article>
    {related.length > 0 && <section className="section related-section"><div className="container"><div className="section-header"><div><span className="section-kicker">KEEP READING</span><h2>Related insights.</h2></div></div><div className="insight-grid">{related.map(i => <InsightCard key={i.slug} insight={i}/>)}</div></div></section>}
  </main>;
}
