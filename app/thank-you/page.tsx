import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Enquiry Information", description: "Information for visitors who have sent an enquiry to Clientoza Digital.", robots: { index: false, follow: false } };

export default function ThankYouPage() { return <main id="main"><section className="section thank-you"><div className="container"><CheckCircle2 size={54}/><h1>Thank you for getting in touch.</h1><p>If you just submitted an enquiry successfully, we&apos;ll respond using the contact details you shared.</p><Link href="/" className="button button-primary">Back to Home</Link></div></section></main> }
