declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export interface TrackAdmissionLeadParams {
  course?: string | null;
  email?: string | null;
  phone?: string | null;
}

/**
 * Normalizes an Indian phone number by stripping non-digits and taking the last
 * 10 digits formatted as `+91XXXXXXXXXX`. Returns `undefined` when fewer than 10
 * digits are present.
 */
function normalizeIndianPhone(phone?: string | null): string | undefined {
  const digits = (phone ?? '').replace(/\D/g, '');
  if (digits.length < 10) return undefined;
  return `+91${digits.slice(-10)}`;
}

/**
 * Pushes a verified `admission_form_submit` conversion event to `window.dataLayer`
 * with normalized Enhanced Conversions `user_data`. SSR-safe.
 */
export function trackAdmissionLead({ course, email, phone }: TrackAdmissionLeadParams): void {
  if (typeof window === 'undefined') return;

  const cleanEmail = (email ?? '').trim().toLowerCase();
  const formattedPhone = normalizeIndianPhone(phone);
  const cleanCourse = (course ?? '').trim();

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'admission_form_submit',
    course_interest: cleanCourse || 'General Enquiry',
    user_data: {
      ...(cleanEmail ? { email: cleanEmail } : {}),
      ...(formattedPhone ? { phone_number: formattedPhone } : {}),
    },
  });
}
