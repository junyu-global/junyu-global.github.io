/**
 * RFQ submission — the SINGLE integration seam.
 *
 * GitHub Pages is static, so submissions are delivered through FormSubmit's AJAX
 * endpoint to the export mailbox. Keep the transport isolated here so it can be
 * replaced later without changing the form UI or validation.
 */

export interface RFQData {
  name: string;
  company: string;
  country: string;
  email: string;
  mobile: string;
  /** Product slug or free text describing the product of interest. */
  product: string;
  message: string;
  /** Honeypot populated only by bots; FormSubmit silently discards it. */
  _honey?: string;
}

export interface RFQResult {
  ok: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RFQ_ENDPOINT = 'https://formsubmit.co/ajax/junyupipe@gmail.com';

type RFQLang = 'en' | 'zh';

const MESSAGES: Record<
  RFQLang,
  Record<'name' | 'company' | 'email' | 'emailInvalid' | 'mobile' | 'mobileInvalid' | 'message', string>
> = {
  en: {
    name: 'Please enter your name.',
    company: 'Please enter your company.',
    email: 'Please enter your email.',
    emailInvalid: 'Please enter a valid email address.',
    mobile: 'Please enter your WhatsApp number.',
    mobileInvalid: 'Please enter a valid WhatsApp number with the country code.',
    message: 'Please tell us what you need.',
  },
  zh: {
    name: '请填写您的姓名。',
    company: '请填写您的公司名称。',
    email: '请填写您的邮箱。',
    emailInvalid: '请填写有效的邮箱地址。',
    mobile: '请填写您的 WhatsApp 手机号码。',
    mobileInvalid: '请填写包含国际区号的有效 WhatsApp 手机号码。',
    message: '请告诉我们您的需求。',
  },
};

/** Shared field validation — reused by the form before calling submit. */
export function validateRFQ(
  data: Partial<RFQData>,
  lang: RFQLang = 'en'
): Partial<Record<keyof RFQData, string>> {
  const m = MESSAGES[lang] ?? MESSAGES.en;
  const errors: Partial<Record<keyof RFQData, string>> = {};
  if (!data.name?.trim()) errors.name = m.name;
  if (!data.company?.trim()) errors.company = m.company;
  if (!data.email?.trim()) {
    errors.email = m.email;
  } else if (!EMAIL_RE.test(data.email.trim())) {
    errors.email = m.emailInvalid;
  }
  if (!data.mobile?.trim()) {
    errors.mobile = m.mobile;
  } else {
    const digitCount = data.mobile.replace(/\D/g, '').length;
    if (digitCount < 7 || digitCount > 15) errors.mobile = m.mobileInvalid;
  }
  if (!data.message?.trim()) errors.message = m.message;
  return errors;
}

export async function submitRFQ(data: RFQData, sourceUrl?: string): Promise<RFQResult> {
  // Guard: never submit invalid data even if the UI is bypassed.
  const errors = validateRFQ(data);
  if (Object.keys(errors).length > 0) {
    return { ok: false, error: 'Please complete the required fields.' };
  }

  const response = await fetch(RFQ_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...data,
      _subject: `New website RFQ — ${data.company.trim()}`,
      _replyto: data.email.trim(),
      _template: 'table',
      _captcha: 'false',
      _url: sourceUrl,
    }),
  });

  let payload: { success?: boolean | string; message?: string } = {};
  try {
    payload = await response.json();
  } catch {
    // The HTTP status still gives us a reliable failure signal.
  }

  const accepted = payload.success === true || payload.success === 'true';
  if (response.ok && accepted) return { ok: true };

  return {
    ok: false,
    error: payload.message || 'Submission failed. Please email us directly at junyupipe@gmail.com.',
  };
}
