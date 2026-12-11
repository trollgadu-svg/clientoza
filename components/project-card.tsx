import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/lib/portfolio";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card">
    <Link className="project-card-image" href={`/portfolio/${project.slug}`} aria-label={`View ${project.name} project details`}>
      <ProjectVisual project={project}/>
    </Link>
    <div className="project-card-body"><div className="project-card-topline"><span className="project-category">{project.category}</span><span className={`project-proof-label ${project.liveUrl ? "is-live" : ""}`}>{project.liveUrl ? "Live site" : project.imageType === "actual" ? "Real capture" : project.conceptOnly ? "Product concept" : "UI preview"}</span></div><h3><Link href={`/portfolio/${project.slug}`}>{project.name}</Link></h3><p>{project.summary}</p><div className="project-card-scope"><strong>Focus</strong><span>{project.highlights.slice(0,2).join(" · ")}</span></div>
      <div className="project-actions"><Link href={`/portfolio/${project.slug}`} className="text-link">View Project Details <ArrowUpRight size={17}/></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-live">Live Project <ExternalLink size={15}/></a>}</div>
    </div>
  </article>;
}
