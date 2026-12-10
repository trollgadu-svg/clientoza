import Link from "next/link";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { BrandMark } from "@/components/brand";
import { contact, industries, services, whatsappUrl } from "@/lib/site";

export function Header() {
  return <header className="site-header">
    <div className="topbar"><div className="container topbar-inner">
      <span className="topbar-note">One place. Every digital solution.</span>
      <div className="topbar-links">
        {contact.email && <a href={`mailto:${contact.email}`}><Mail size={14}/>{contact.email}</a>}
        {contact.whatsapp && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Phone size={14}/>+{contact.whatsapp}</a>}
        {contact.linkedin && <a aria-label="LinkedIn" href={contact.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={15}/></a>}
        {contact.instagram && <a aria-label="Instagram" href={contact.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon size={15}/></a>}
        <Link href="/contact" className="topbar-consult">Let&apos;s talk</Link>
      </div>
    </div></div>
    <div className="nav-shell"><div className="container nav-inner">
      <BrandMark/>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/">Home</Link><Link href="/about">About</Link>
        <div className="nav-dropdown"><Link href="/services" className="nav-trigger">Services <ChevronDown size={14}/></Link><div className="dropdown-panel services-menu">{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div></div>
        <div className="nav-dropdown"><Link href="/industries" className="nav-trigger">Industries <ChevronDown size={14}/></Link><div className="dropdown-panel">{industries.map(i=><Link key={i.slug} href={`/industries/${i.slug}`}>{i.title}</Link>)}</div></div>
        <Link href="/startups">Startups</Link><Link href="/portfolio">Portfolio</Link><Link href="/contact">Contact Us</Link>
      </nav>
      <Link href="/contact" className="button button-primary nav-cta">Get Free Consultation</Link>
      <details className="mobile-nav"><summary className="menu-toggle" aria-label="Toggle mobile menu"><Menu className="menu-open-icon"/><X className="menu-close-icon"/></summary>
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
          <Link href="/">Home</Link><Link href="/about">About</Link>
          <details><summary>Services</summary><div>{services.map(s=><Link key={s.slug} href={`/services/${s.slug}`}>{s.title}</Link>)}</div></details>
          <details><summary>Industries</summary><div>{industries.map(i=><Link key={i.slug} href={`/industries/${i.slug}`}>{i.title}</Link>)}</div></details>
          <Link href="/startups">Startups</Link><Link href="/portfolio">Portfolio</Link><Link href="/contact">Contact Us</Link>
          <Link href="/contact" className="button button-primary">Get Free Consultation</Link>
        </nav>
      </details>
    </div></div>
  </header>;
}
