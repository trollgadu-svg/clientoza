import { withPageMetadata } from "@/lib/page-metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { InsightCard } from "@/components/insight-card";
import { categorySlug, insightCategories, insights } from "@/lib/insights";
export const metadata: Metadata = withPageMetadata({title:"Insights",description:"Practical articles on websites, mobile apps, e-commerce, software, SEO, marketing and social media from Clientoza Digital.",alternates:{canonical:"/insights/"}});
export default function InsightsPage(){return <main id="main"><section className="page-hero"><div className="container"><span className="section-kicker">IDEAS & INSIGHTS</span><h1>Useful thinking for<br/><span>your next digital move.</span></h1><p>Practical notes on building websites, planning products and making digital marketing more useful.</p></div></section><section className="section"><div className="container"><div className="insight-categories"><Link href="/insights" className="active">All articles</Link>{insightCategories.map(c=><Link key={c} href={`/insights/category/${categorySlug(c)}`}>{c}</Link>)}</div><div className="insight-grid">{insights.map(i=><InsightCard key={i.slug} insight={i}/>)}</div></div></section></main>}
