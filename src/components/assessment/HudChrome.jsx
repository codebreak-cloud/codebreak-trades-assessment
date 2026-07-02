import { useReticle } from '../../hooks/useReticle';

export function HudChrome({ diagnosticVersion, sector, progressLabel, progressPct, reticleEnabled, onAbort }) {
  const { ref: reticleRef, visible: reticleVisible } = useReticle(reticleEnabled);

  return (
    <>
      <img src="/assets/dino-watermark-grey.png" alt="" className="assessment-watermark" />

      <div className="hud-topline">
        <div className="hud-topline-left">
          <span className="dot" />
          {diagnosticVersion}
        </div>
        <div className="hud-topline-right">
          SECTOR: {sector} // {progressLabel}
        </div>
      </div>
      <span className="hud-corner tl" />
      <span className="hud-corner tr" />
      <span className="hud-corner bl" />
      <span className="hud-corner br" />

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {reticleVisible && (
        <div ref={reticleRef} className="reticle">
          <div className="reticle-ring" />
          <div className="reticle-dot" />
          <div className="reticle-tick top" />
          <div className="reticle-tick bottom" />
          <div className="reticle-tick left" />
          <div className="reticle-tick right" />
        </div>
      )}

      <button type="button" className="abort-btn" onClick={onAbort}>
        ✕ ABORT
      </button>
    </>
  );
}
