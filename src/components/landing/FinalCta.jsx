export function FinalCta({ copy, onStart }) {
  return (
    <section className="final-cta">
      <img src="/assets/dino-watermark-grey.png" alt="" className="final-watermark" />
      <div className="final-inner">
        <p className="final-kicker">{copy.finalKicker}</p>
        <h2>{copy.finalH2}</h2>
        <p className="final-sub">{copy.finalSub}</p>
        <button type="button" className="cb-cta cta-final" onClick={onStart}>
          {copy.finalCta}
        </button>
        <p className="final-proof">{copy.finalProof}</p>
      </div>
    </section>
  );
}
