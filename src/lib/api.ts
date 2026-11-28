export interface EnquiryPayload {
  name: string;
  mobile: string;
  email: string;
  scheme: string;
  location: string;
  message: string;
  /** honeypot – must stay empty */
  website: string;
  /** milliseconds the form was open, used as a basic bot check */
  elapsed: number;
}

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? "";

/** Resolves only when the server confirms the enquiry was stored. Throws otherwise. */
export async function submitEnquiry(payload: EnquiryPayload): Promise<void> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(`${API_BASE}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) {
      let msg = "We could not save your enquiry right now.";
      try {
        const data = await res.json();
        if (data?.error) msg = data.error;
      } catch {
        /* non-JSON response (e.g. no backend running) */
      }
      throw new Error(msg);
    }
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new Error("The request timed out. Please try again or contact us on WhatsApp.");
    }
    if (err instanceof TypeError) {
      throw new Error("We could not reach the server. Please try again or contact us on WhatsApp.");
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
