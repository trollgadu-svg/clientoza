import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InsightCard } from "@/components/insight-card";
import { categorySlug, insightCategories, insights } from "@/lib/insights";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return insightCategories.map(category => ({ category: categorySlug(category) })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const name = insightCategories.find(value => categorySlug(value) === category);
  return name ? withPageMetadata({ title: `${name} Insights`, description: `Read Clientoza Digital articles about ${name.toLowerCase()}, with practical questions and next steps.`, alternates: { canonical: `/insights/category/${category}/` } }) : {};
}
export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const name = insightCategories.find(value => categorySlug(value) === category);
  if (!name) notFound();
  return <main id="main"><section className="page-hero"><div className="container"><Link href="/insights" className="back-link">← All insights</Link><span className="section-kicker">INSIGHTS / CATEGORY</span><h1>{name}<span className="page-hero-dot">.</span></h1><p>Practical notes and ideas from Clientoza Digital.</p></div></section><section className="section"><div className="container"><div className="insight-grid">{insights.filter(i => i.category === name).map(i => <InsightCard insight={i} key={i.slug}/>)}</div></div></section></main>;
}
