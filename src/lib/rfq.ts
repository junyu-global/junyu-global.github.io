/**
 * RFQ submission — the SINGLE integration seam.
 *
 * Phase 1 (current): no backend. `submitRFQ` validates, logs, simulates network
 * latency and resolves successfully so the full UX (loading → success/error) can be
 * exercised locally.
 *
 * Phase 2 (deploy): wire a real transport HERE ONLY. The form UI calls `submitRFQ`
 * and never contains transport logic, so swapping in Formspree / Cloudflare Forms /
 * an email API requires changing just this function — not the markup or validation.
 */

export interface RFQData {
  name: string;
  company: string;
  country: string;
  email: string;
  /** Product slug or free text describing the product of interest. */
  product: string;
  message: string;
}

export interface RFQResult {
  ok: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Shared field validation — reused by the form before calling submit. */
export function validateRFQ(data: Partial<RFQData>): Partial<Record<keyof RFQData, string>> {
  const errors: Partial<Record<keyof RFQData, string>> = {};
  if (!data.name?.trim()) errors.name = 'Please enter your name.';
  if (!data.company?.trim()) errors.company = 'Please enter your company.';
  if (!data.email?.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!EMAIL_RE.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.message?.trim()) errors.message = 'Please tell us what you need.';
  return errors;
}

export async function submitRFQ(data: RFQData): Promise<RFQResult> {
  // Guard: never submit invalid data even if the UI is bypassed.
  const errors = validateRFQ(data);
  if (Object.keys(errors).length > 0) {
    return { ok: false, error: 'Please complete the required fields.' };
  }

  // TODO Phase 2: replace this stub with the real transport, e.g.
  //   const res = await fetch(FORMSPREE_ENDPOINT, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  //     body: JSON.stringify(data),
  //   });
  //   return { ok: res.ok, error: res.ok ? undefined : 'Submission failed. Please email us directly.' };
  // (Cloudflare Pages / Netlify Forms are alternatives.) Do NOT change the form UI.
  console.info('[RFQ stub] would submit:', data);
  await new Promise((resolve) => setTimeout(resolve, 600)); // simulate latency
  return { ok: true };
}
