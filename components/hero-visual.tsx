import Image from "next/image";

const showcase = [
  { slug: "devpawn", name: "DevPawn", description: "Developer learning platform" },
  { slug: "loveverse", name: "LoveVerse", description: "Personalised digital experiences" },
  { slug: "five63", name: "Five63", description: "Local business discovery" },
  { slug: "bhurv-group", name: "Bhurv Group", description: "Film production website" },
  { slug: "staklemeet", name: "StakleMeet", description: "B2B sourcing platform" },
  { slug: "manortha", name: "Manortha", description: "Property developer website" },
] as const;

export function HeroVisual() {
  return (
    <div className="hero-work" aria-label="Selected Clientoza Digital website projects">
      <div className="hero-work-heading">
        <span className="hero-work-live"><i aria-hidden="true" /> SELECTED WEBSITE WORK</span>
      </div>
      <div className="hero-work-carousel">
        <div className="hero-work-track">
          {[...showcase, showcase[0]].map((project, index) => (
            <div className="hero-work-slide" key={`${project.slug}-${index}`} aria-hidden={index === showcase.length}>
              <div className="hero-work-feature">
                <div className="hero-work-browser" aria-hidden="true">
                  <span /><span /><span /><small>PROJECT PREVIEW</small>
                </div>
                <Image
                  src={`/portfolio/${project.slug}-640.webp`}
                  alt={`${project.name} website homepage`}
                  width={640}
                  height={360}
                  sizes="(max-width: 900px) min(100vw - 32px, 620px), 590px"
                  loading="eager"
                />
                <div className="hero-work-caption">
                  <strong>{project.name}</strong>
                  <small>{project.description}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
