"use client";
import { useState } from "react";
import type { Project } from "@/lib/portfolio";
import { ProjectCard } from "@/components/project-card";

const filters = [
  {id:"all",label:"All Projects"},
  {id:"websites-platforms",label:"Websites & Web Platforms"},
  {id:"software-applications",label:"Software Applications"},
  {id:"mobile-applications",label:"Mobile Applications"},
  {id:"desktop-applications",label:"Desktop Applications"},
] as const;

export function PortfolioGallery({projects}:{projects:Project[]}) {
  const [filter,setFilter]=useState<(typeof filters)[number]["id"]>("all");
  const shown=filter==="all"?projects:filter==="desktop-applications"?projects.filter(p=>p.desktop):projects.filter(p=>p.groups.includes(filter));
  return <><div className="portfolio-filter" role="group" aria-label="Filter projects by category">{filters.map(item=><button type="button" key={item.id} onClick={()=>setFilter(item.id)} aria-pressed={filter===item.id} className={filter===item.id?"active":""}>{item.label}</button>)}</div><p className="filter-count" aria-live="polite">Showing {shown.length} {shown.length===1?"project":"projects"}</p><div className="project-grid">{shown.map(project=><ProjectCard project={project} key={project.slug}/>)}</div></>;
}
