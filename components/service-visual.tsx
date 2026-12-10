import { ArrowUpRight, Blocks, Code2, LayoutTemplate, Megaphone, Palette, Search, ShoppingBag, Smartphone } from "lucide-react";

const iconMap:Record<string,typeof LayoutTemplate>={
  "website-development":LayoutTemplate,
  "ecommerce-development":ShoppingBag,
  "mobile-app-development":Smartphone,
  "custom-software":Blocks,
  "ui-ux-product-design":Palette,
  "search-engine-optimisation":Search,
  "digital-marketing":Megaphone,
  "social-media-marketing":Megaphone,
  "content-communication-marketing":Code2,
  "branding-creative":Palette,
  "technical-support":Blocks,
};

export function ServiceVisual({title,parentSlug,items}:{title:string;parentSlug:string;items:string[]}){
  const Icon=iconMap[parentSlug]||LayoutTemplate;
  return <div className="service-visual" role="img" aria-label={`Illustrative planning mockup for ${title}`}>
    <div className="service-visual-glow"/>
    <div className="service-visual-window"><div className="service-visual-toolbar"><span/><span/><span/><div>CLIENTOZA / SERVICE PLAN</div></div><div className="service-visual-content"><div className="service-visual-main"><span className="service-visual-icon"><Icon size={28} strokeWidth={1.7}/></span><small>BUILT AROUND YOUR GOALS</small><strong>{title}</strong><div className="service-visual-lines"><i/><i/><i/></div><div className="service-visual-button">Start a project <ArrowUpRight size={13}/></div></div><div className="service-visual-side">{items.slice(0,3).map((item,index)=><div key={item}><span>0{index+1}</span><b>{item}</b></div>)}</div></div></div>
    <span className="service-visual-caption">Illustrative service mockup</span>
  </div>;
}
