export function WhatThisIs({ copy, onStart }) {
  return (
    <section className="what-this-is">
      <div className="wrap">
        <p className="section-kicker">{copy.whatKicker}</p>
        <h2 className="section-h2" style={{ fontSize: 'clamp(28px, 3.6vw, 44px)' }}>
          {copy.whatH2}
        </h2>
        <div className="what-body">
          {copy.whatBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div style={{ marginTop: 38 }}>
          <button type="button" className="cb-cta" onClick={onStart}>
            {copy.ctaPrimary}
          </button>
        </div>
      </div>
    </section>
  );
}
