export function Hero({ copy, onStart }) {
  return (
    <section className="hero">
      <img src="/assets/dino-watermark-grey.png" alt="" className="hero-watermark" />
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">
            <span className="pulse-dot" />
            {copy.eyebrow}
          </div>
          <h1>
            {copy.h1Pre}
            <span className="highlight">{copy.h1Highlight}</span>
            {copy.h1Post}
          </h1>
          <p className="hero-sub">{copy.subhead}</p>
          <div className="hero-cta-col">
            <button type="button" className="cb-cta cta-hero" onClick={onStart}>
              {copy.ctaPrimary}
            </button>
            <p className="cta-subline">{copy.ctaSubline}</p>
          </div>
        </div>
        <div className="hero-media">
          <span className="hud-bracket tl" />
          <span className="hud-bracket tr" />
          <span className="hud-bracket bl" />
          <span className="hud-bracket br" />
          <div className="hero-rec-tag">{copy.heroTag}</div>
          <img src="/assets/hero-trades.jpg" alt="Trades owner on site" className="hero-image" />
        </div>
      </div>
      <div className="scroll-cue">
        <span>SCROLL</span>
        <div className="pill">
          <span className="pill-dot" />
        </div>
      </div>
    </section>
  );
}
