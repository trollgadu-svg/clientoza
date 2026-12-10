import Image from "next/image";
import type { Project } from "@/lib/portfolio";
import { PortfolioStudy } from "@/components/portfolio-studies";

export function ProjectVisual({ project, detail = false }: { project: Project; detail?: boolean }) {
  if (project.imageType !== "actual") {
    return <PortfolioStudy project={project} detail={detail} />;
  }

  return <picture>
    <source type="image/webp" srcSet={`${project.image.replace(/\.webp$/, "-640.webp")} 640w, ${project.image} 1200w`} sizes={detail ? "(max-width: 700px) calc(100vw - 32px), (max-width: 1200px) 100vw, 1200px" : "(max-width: 700px) calc(100vw - 32px), (max-width: 1100px) 50vw, 33vw"} />
    <Image src={project.image} alt={project.imageAlt} width={1200} height={675} sizes={detail ? "(max-width: 1200px) 100vw, 1200px" : "(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"} loading={detail ? "eager" : "lazy"} fetchPriority={detail ? "high" : undefined} />
  </picture>;
}
