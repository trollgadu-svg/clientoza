import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FloatingContact } from "@/components/floating-contact";
import { Analytics } from "@/components/analytics";
import { contact } from "@/lib/site";
import "./globals.css";
import "./trust-enhancements.css";
import "@/components/project-visual.css";
import "@/components/portfolio-studies.css";
import "@/components/portfolio-concepts.css";
import "./portfolio/portfolio-spacing.css";

export const metadata: Metadata = {
  metadataBase: new URL(contact.websiteUrl),
  title: { default: "Clientoza Digital | Web Development & Digital Marketing in India", template: "%s | Clientoza Digital" },
  description: "Based in Visakhapatnam, Clientoza Digital serves businesses across India with websites, mobile apps, custom software, e-commerce and digital marketing.",
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }], apple: "/apple-icon.png" },
  openGraph: { type: "website", siteName: "Clientoza Digital", title: "Clientoza Digital", description: "One place. Every digital solution.", url: contact.websiteUrl, images: [{ url: "/og-clientoza.png", width: 1200, height: 630, alt: "Clientoza Digital – One place. Every digital solution." }] },
  twitter: { card: "summary_large_image", title: "Clientoza Digital", description: "One place. Every digital solution.", images: ["/og-clientoza.png"] },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined, other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined },
};

const organization = { "@context": "https://schema.org", "@type": "Organization", "@id": `${contact.websiteUrl}/#organization`, name: "Clientoza Digital", description: "Software company based in Visakhapatnam, India, offering website development, mobile application development, custom software, SEO and digital marketing services.", url: contact.websiteUrl, logo: `${contact.websiteUrl}/logo-dark.svg`, email: contact.email, telephone: `+${contact.whatsapp}`, sameAs: [contact.linkedin, contact.instagram].filter(Boolean) };
const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": `${contact.websiteUrl}/#website`, name: "Clientoza Digital", url: contact.websiteUrl, publisher: { "@id": organization["@id"] } };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"/></head><body suppressHydrationWarning><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}/><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/><FloatingContact/><Analytics/></body></html>;
}
