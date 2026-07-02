export function CapturePhase({ copy, offramp, form, onChange, error, onSubmit, submitting }) {
  const tag = offramp ? copy.captureOfframpTag : copy.captureFullTag;
  const headline = offramp ? copy.captureOfframpHeadline : copy.captureFullHeadline;
  const sub = offramp ? copy.captureOfframpSub : copy.captureFullSub;
  const cta = offramp ? copy.captureOfframpCta : copy.captureFullCta;
  const foot = offramp ? copy.captureOfframpFoot : copy.captureFullFoot;

  return (
    <div className="capture-panel">
      <div className="capture-tag">
        <span className="pulse-dot" />
        {tag}
      </div>
      <h2 className="capture-headline">{headline}</h2>
      <p className="capture-sub">{sub}</p>
      <div className="capture-fields">
        {!offramp && (
          <input
            value={form.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="First name"
          />
        )}
        <input
          type="email"
          value={form.email}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="Email address"
        />
        {!offramp && (
          <input
            type="tel"
            value={form.mobile}
            onChange={(e) => onChange('mobile', e.target.value)}
            placeholder="Mobile number"
          />
        )}
      </div>
      {error && <p className="capture-error">! {error}</p>}
      <button type="button" className="cb-cta capture-submit" onClick={onSubmit} disabled={submitting}>
        {submitting ? 'PROCESSING…' : cta}
      </button>
      <p className="capture-foot">{foot}</p>
    </div>
  );
}
