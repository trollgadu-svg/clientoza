import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { AnalyticsSettingsButton } from "@/components/analytics";
import { InstagramIcon, LinkedinIcon } from "@/components/social-icons";
import { BrandMark } from "@/components/brand";
import { contact, services, whatsappUrl } from "@/lib/site";

export function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div className="footer-about"><BrandMark light/><p>Based in {contact.baseLocation}, serving businesses across {contact.serviceArea} with thoughtful digital solutions.</p><div className="footer-social">{contact.linkedin && <a href={contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><LinkedinIcon size={18}/></a>}{contact.instagram && <a href={contact.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramIcon size={18}/></a>}</div></div>
    <div><h3>Explore</h3><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/startups">For Startups</Link><Link href="/industries">Industries</Link><Link href="/portfolio">Portfolio</Link><Link href="/insights">Insights</Link><Link href="/locations/visakhapatnam">Visakhapatnam</Link><Link href="/contact">Contact</Link></div>
    <div><h3>Popular services</h3>{services.slice(0,5).map(service => <Link key={service.slug} href={`/services/${service.slug}`}>{service.title}</Link>)}</div>
    <div><h3>Start a conversation</h3><p>Tell us what you&apos;re building. We&apos;ll help you work out the next step.</p><Link href="/contact" className="footer-contact-link">Get Free Consultation</Link>{contact.email && <a href={`mailto:${contact.email}`}><Mail size={16}/>{contact.email}</a>}{contact.whatsapp && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={16}/>WhatsApp</a>}</div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Clientoza Digital. All rights reserved.</span><span className="footer-legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/cookies">Cookies</Link><AnalyticsSettingsButton/></span></div></footer>;
}
