// Builds a prefilled Calendly booking URL for GREEN/AMBER verdicts, carrying
// the verdict + revenue band through as UTM/hidden fields so the caller sees
// the warm read before dialling. Configure VITE_CALENDLY_EVENT_URL.

const CALENDLY_EVENT_URL = import.meta.env.VITE_CALENDLY_EVENT_URL || 'https://calendly.com/codebreak/growth-consultation';

export function buildCalendlyUrl({ form, verdict }) {
  const params = new URLSearchParams();
  if (form.name) params.set('name', form.name);
  if (form.email) params.set('email', form.email);
  if (form.mobile) params.set('a1', form.mobile);
  params.set('utm_content', verdict.code.toLowerCase());
  if (verdict.band) params.set('utm_term', verdict.band.replace(/\s+/g, '-').toLowerCase());
  return `${CALENDLY_EVENT_URL}?${params.toString()}`;
}
