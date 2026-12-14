"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CaptchaField } from "@/components/captcha-field";
import { contact, services } from "@/lib/site";
import { trackEvent } from "@/lib/analytics";
import { submitEnquiry, submissionErrorMessage } from "@/lib/form-submission";

type Status = "idle" | "submitting" | "success" | "error";

export function EnquiryForm({ compact = false, source = "contact", startup = false }: { compact?: boolean; source?: string; startup?: boolean }) {
  const messageHelpId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const pendingRef = useRef(false);
  const lastSuccess = useRef<{ fingerprint: string; at: number } | null>(null);
  const captchaResetRef = useRef<(() => void) | null>(null);
  const [captchaToken, setCaptchaToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [recovery, setRecovery] = useState<{ email: string; whatsapp: string } | null>(null);
  const useWeb3Forms = Boolean(contact.web3FormsAccessKey);
  const endpoint = useWeb3Forms ? "https://api.web3forms.com/submit" : `https://formsubmit.co/ajax/${contact.formSubmitId}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pendingRef.current) return;
    const form = formRef.current;
    if (!form || !form.reportValidity()) return;
    const data = new FormData(form);
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    const phoneInput = form.elements.namedItem("phone") as HTMLInputElement;
    if (phone.length < 8 || phone.length > 15) {
      phoneInput.setCustomValidity("Enter a valid phone number with 8 to 15 digits.");
      phoneInput.reportValidity();
      return;
    }
    phoneInput.setCustomValidity("");
    if (String(data.get("_honey") || "").trim() || data.get("botcheck")) {
      setStatus("error");
      setError("Your message could not be sent. Please try again.");
      return;
    }
    if (useWeb3Forms && !captchaToken) {
      setStatus("error");
      setError("Please complete the CAPTCHA check before sending.");
      return;
    }
    const fields = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      company: String(data.get("company") || "").trim(),
      website: String(data.get("website") || "").trim(),
      service: String(data.get("service") || "").trim(),
      budget: String(data.get("budget") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };
    const recoveryText = [
      `New ${startup ? "startup" : "project"} enquiry from ${fields.name}`,
      `Email: ${fields.email}`,
      `WhatsApp: ${fields.phone}`,
      fields.company && `Business: ${fields.company}`,
      fields.website && `Website: ${fields.website}`,
      `Service: ${fields.service}`,
      fields.budget && `Budget: ${fields.budget}`,
      `Project: ${fields.message.slice(0, 2500)}`,
    ].filter(Boolean).join("\n");
    setRecovery({
      email: `mailto:${contact.email}?subject=${encodeURIComponent(startup ? "Startup enquiry for Clientoza" : "Project enquiry for Clientoza")}&body=${encodeURIComponent(recoveryText)}`,
      whatsapp: `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(recoveryText)}`,
    });
    const fingerprint = JSON.stringify(fields);
    if (lastSuccess.current?.fingerprint === fingerprint && Date.now() - lastSuccess.current.at < 30_000) {
      setStatus("error");
      setError("This enquiry was just sent. Please wait before sending it again.");
      return;
    }
    const payload: Record<string, string> = {
      name: fields.name,
      email: fields.email,
      phone: fields.phone,
      company_name: fields.company,
      website_url: fields.website,
      service_required: fields.service,
      project_budget: fields.budget,
      message: fields.message,
      consent: "Yes — contact me about this enquiry",
      enquiry_source: source,
      enquiry_page: `${window.location.origin}${window.location.pathname}`,
    };
    if (useWeb3Forms) {
      payload.access_key = contact.web3FormsAccessKey;
      payload.subject = startup ? "New Startup Enquiry - Clientoza Digital" : "New Website Enquiry – Clientoza Digital";
      payload.from_name = "Clientoza Digital Website";
      payload["h-captcha-response"] = captchaToken;
    } else {
      payload._subject = startup ? "New Startup Enquiry - Clientoza Digital" : "New Website Enquiry – Clientoza Digital";
      payload._replyto = fields.email;
      payload._template = "table";
      payload._honey = "";
      payload._url = `${window.location.origin}${window.location.pathname}`;
    }
    pendingRef.current = true;
    setStatus("submitting");
    setError("");
    try {
      const result = await submitEnquiry(endpoint, payload);
      if (!result.accepted) {
        if (useWeb3Forms) { captchaResetRef.current?.(); setCaptchaToken(""); }
        setStatus("error");
        setError(submissionErrorMessage(result));
        return;
      }
      lastSuccess.current = { fingerprint, at: Date.now() };
      form.reset();
      setRecovery(null);
      captchaResetRef.current?.();
      setCaptchaToken("");
      setStatus("success");
      trackEvent("generate_lead", { lead_source: source });
    } catch {
      if (useWeb3Forms) { captchaResetRef.current?.(); setCaptchaToken(""); }
      setStatus("error");
      setError("We couldn't connect to the form service. Your details are still here; please try again.");
    } finally {
      pendingRef.current = false;
    }
  }

  return <form ref={formRef} className={`enquiry-form ${compact ? "enquiry-form-compact" : ""}`} action={endpoint} method="POST" onSubmit={handleSubmit}>
    {useWeb3Forms && <><input type="hidden" name="access_key" value={contact.web3FormsAccessKey}/><input type="hidden" name="subject" value={startup ? "New Startup Enquiry - Clientoza Digital" : "New Website Enquiry - Clientoza Digital"}/><input type="hidden" name="from_name" value="Clientoza Digital Website"/></>}
    <div className="form-row"><label>{startup ? "Your Name" : "Full name"} <span>*</span><input name="name" type="text" placeholder="Your name" autoComplete="name" maxLength={120} required/></label><label>{startup ? "Email Address" : "Business email"} <span>*</span><input name="email" type="email" placeholder="you@company.com" autoComplete="email" maxLength={254} required/></label></div>
    <div className="form-row"><label>{startup ? "WhatsApp Number" : "Phone / WhatsApp number"} <span>*</span><input name="phone" type="tel" placeholder="+91 98765 43210" autoComplete="tel" inputMode="tel" pattern="[+0-9\(\) .\-]{8,22}" title="Use 8 to 15 digits; spaces and country code are fine." onInput={event => event.currentTarget.setCustomValidity("")} required/></label><label>{startup ? "Business / Startup Name" : "Company name"}<input name="company" type="text" placeholder={startup ? "Your idea or business name (optional)" : "Your company (optional)"} autoComplete="organization" maxLength={120}/></label></div>
    {startup ? <label>What do you want to build? <span>*</span><select name="service" defaultValue="" required><option value="" disabled>Choose an option</option><option>Business Website</option><option>Mobile Application</option><option>E-commerce Website</option><option>Custom Software</option><option>Not Sure – Need Guidance</option></select></label> : <div className="form-row"><label>Website URL<input name="website" type="url" placeholder="https://example.com (optional)" autoComplete="url" maxLength={300}/></label><label>Service required <span>*</span><select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(service => <option key={service.slug} value={service.title}>{service.title}</option>)}<option value="Not sure yet">Not sure yet</option></select></label></div>}
    <label>{startup ? "Approximate Budget" : "Project budget"}<select name="budget" defaultValue=""><option value="">Select a range (optional)</option>{startup ? <><option>Under ₹5,000</option><option>₹5,000 – ₹10,000</option><option>₹10,000 – ₹25,000</option><option>Above ₹25,000</option><option>Not sure yet</option></> : <><option>Under ₹50,000</option><option>₹50,000 – ₹2 lakh</option><option>₹2 lakh – ₹5 lakh</option><option>Above ₹5 lakh</option><option>Still planning</option></>}</select></label>
    <label>{startup ? "Describe Your Idea" : "Project description"} <span>*</span><textarea name="message" rows={compact ? 3 : 5} placeholder={startup ? "Tell us about the business idea, who it serves and what you hope to build first." : "What are you looking to build or improve?"} minLength={20} maxLength={5000} aria-describedby={messageHelpId} required/><small id={messageHelpId}>Please include at least 20 characters about your project.</small></label>
    <label className="form-consent"><input type="checkbox" name="consent" value="yes" required/><span>I agree to the <Link href="/privacy">Privacy Policy</Link> and consent to being contacted about this enquiry. *</span></label>
    <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input type="text" name="_honey" tabIndex={-1} autoComplete="off"/></label><label>Leave this box unchecked<input type="checkbox" name="botcheck" tabIndex={-1}/></label></div>
    {useWeb3Forms && <CaptchaField compact={compact} onVerify={setCaptchaToken} resetRef={captchaResetRef}/>}
    <button type="submit" className="button button-primary" disabled={status === "submitting"} aria-busy={status === "submitting"}>{status === "submitting" ? "Sending enquiry…" : startup ? "Let's Discuss My Idea" : "Send Enquiry"}</button>
    {status === "success" && <p className="form-feedback form-feedback-success" role="status">Thank you. The form service accepted your enquiry. We&apos;ll use the details you provided to respond.</p>}
    {status === "error" && <div className="form-feedback form-feedback-error" role="alert"><p>{error}</p>{recovery && <div className="form-recovery"><a href={recovery.whatsapp} target="_blank" rel="noopener noreferrer">Send these details on WhatsApp</a><a href={recovery.email}>Open them in your email app</a></div>}</div>}
    <p className="form-note">We use your details to respond to this enquiry. Read our <Link href="/privacy">Privacy Policy</Link>. You can also reach us directly by <a href={`mailto:${contact.email}`}>email</a> or <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
  </form>;
}
