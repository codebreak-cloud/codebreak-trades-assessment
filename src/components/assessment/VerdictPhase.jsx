import { useTypewriter } from '../../hooks/useTypewriter';

export function VerdictPhase({ verdict, onCta, onExit }) {
  const accent = verdict.alert ? 'var(--cb-red)' : 'var(--cb-yellow)';
  const typed = useTypewriter(verdict.headline, 26);

  return (
    <div className="verdict-panel">
      <div className="verdict-header">
        <span
          className="verdict-badge"
          style={{ color: verdict.alert ? '#fff' : '#111', background: accent }}
        >
          {verdict.code}
        </span>
        <span className="verdict-code-label">{verdict.codeLabel}</span>
        <span className="verdict-status" style={{ color: accent, borderColor: accent, border: `1px solid ${accent}` }}>
          STATUS: {verdict.statusWord}
        </span>
      </div>

      {verdict.flagLeaking && <div className="verdict-flag">! FLAG: CONFIDENT-BUT-LEAKING</div>}

      <h2 className="verdict-headline" style={{ color: accent }}>
        {typed}
        <span className="verdict-cursor" style={{ background: accent }} />
      </h2>

      <div className="verdict-paras" style={{ borderLeft: `2px solid ${accent}` }}>
        {verdict.paras.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="verdict-cta-row">
        <button
          type="button"
          className={`verdict-cta ${verdict.alert ? 'alert' : 'standard'}`}
          onClick={onCta}
        >
          {verdict.ctaLabel}
        </button>
      </div>

      {verdict.note && <p className="verdict-note">{verdict.note}</p>}

      <div className="return-base">
        <button type="button" onClick={onExit}>
          ← RETURN TO BASE
        </button>
      </div>
    </div>
  );
}
