type SubmissionResult =
  | { accepted: true }
  | { accepted: false; reason: "activation" | "rate-limit" | "provider" | "network" | "timeout" };

/** HTTP 200 alone is not acceptance: FormSubmit uses it for activation errors too. */
export async function submitEnquiry(
  endpoint: string,
  payload: Record<string, string>,
  timeoutMs = 20_000,
): Promise<SubmissionResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    // The provider can label JSON as text/html, and outages can return HTML.
    const text = await response.text();
    if (response.status === 429) return { accepted: false, reason: "rate-limit" };
    if (!response.ok) return { accepted: false, reason: "provider" };
    let reply: unknown;
    try { reply = JSON.parse(text); }
    catch { return { accepted: false, reason: "provider" }; }
    if (!reply || typeof reply !== "object") return { accepted: false, reason: "provider" };
    const result = reply as { success?: unknown; message?: unknown };
    if (typeof result.message === "string" && /needs? activation|requires? activation|activate (?:your|the|this) form/i.test(result.message)) {
      return { accepted: false, reason: "activation" };
    }
    return result.success === true || result.success === "true"
      ? { accepted: true }
      : { accepted: false, reason: "provider" };
  } catch {
    return { accepted: false, reason: controller.signal.aborted ? "timeout" : "network" };
  } finally {
    clearTimeout(timer);
  }
}

export function submissionErrorMessage(result: Extract<SubmissionResult, { accepted: false }>): string {
  switch (result.reason) {
    case "activation":
      return "Online enquiries are temporarily unavailable. We couldn't confirm your message was sent. Please send your details by WhatsApp or email below.";
    case "rate-limit":
      return "Too many attempts. Your details are still here. Please wait before trying again, or use WhatsApp or email below.";
    case "timeout":
      return "The form service took too long to respond. We couldn't confirm your enquiry was sent. Your details are still here; please use WhatsApp or email below.";
    case "network":
      return "We couldn't connect to the form service. Your details are still here. Please try again, or use WhatsApp or email below.";
    default:
      return "The form service couldn't confirm your enquiry. Your details are still here. Please try again, or use WhatsApp or email below.";
  }
}
