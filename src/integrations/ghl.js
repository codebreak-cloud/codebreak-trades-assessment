// Push the captured lead + full assessment record to GoHighLevel before the
// verdict is revealed. Configure VITE_GHL_WEBHOOK_URL in the deploy environment
// (Netlify env vars). Silently no-ops (and warns) if unset, so local dev and
// design review don't need a live webhook.

const WEBHOOK_URL = import.meta.env.VITE_GHL_WEBHOOK_URL;

export async function pushLeadToGHL({ form, answers, verdict, profession }) {
  if (!WEBHOOK_URL) {
    console.warn('[ghl] VITE_GHL_WEBHOOK_URL not set — skipping lead push.', {
      form,
      verdict: verdict.code,
    });
    return { skipped: true };
  }

  const tags = [`assessment-${verdict.code.toLowerCase()}`, profession];
  if (verdict.flagLeaking) tags.push('confident-but-leaking');

  const payload = {
    firstName: form.name || '',
    email: form.email,
    phone: form.mobile || '',
    tags,
    revenueBand: verdict.band,
    verdict: verdict.code,
    verdictLabel: verdict.codeLabel,
    answers: Object.fromEntries(Object.entries(answers).map(([id, a]) => [id, a.k])),
  };

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return { ok: res.ok, status: res.status };
  } catch (err) {
    console.error('[ghl] Lead push failed', err);
    return { ok: false, error: err };
  }
}
