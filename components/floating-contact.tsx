import { Mail, MessageCircle } from "lucide-react";
import { contact, whatsappUrl } from "@/lib/site";

export function FloatingContact() {
  if (!contact.email && !contact.whatsapp) return null;
  return <div className="floating-contact" aria-label="Quick contact options">
    {contact.whatsapp && <a className="float-whatsapp" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Clientoza Digital on WhatsApp"><MessageCircle size={22}/><span>WhatsApp</span></a>}
    {contact.email && <a className="float-email" href={`mailto:${contact.email}`} aria-label="Email Clientoza Digital"><Mail size={21}/><span>Email</span></a>}
  </div>;
}
