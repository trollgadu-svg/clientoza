import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Insight } from "@/lib/insights";

export function InsightCard({ insight }: { insight: Insight }) {
  return <article className="insight-card">
    <Link href={`/insights/${insight.slug}`} className="insight-card-image" aria-label={`Read ${insight.title}`}><Image src={`/insights/${insight.slug}.svg`} alt={`${insight.title} article cover`} width={1200} height={675} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"/></Link>
    <div className="insight-card-body"><span className="section-kicker">{insight.category.toUpperCase()} · {insight.readTime}</span><h3><Link href={`/insights/${insight.slug}`}>{insight.title}</Link></h3><p>{insight.excerpt}</p><Link className="text-link" href={`/insights/${insight.slug}`}>Read article <ArrowUpRight size={17}/></Link></div>
  </article>;
}
