export function Pain({ copy, onStart }) {
  return (
    <section className="pain">
      <div className="wrap">
        <div>
          <p className="section-kicker alert">{copy.painKicker}</p>
          <h2 className="section-h2">{copy.painH2}</h2>
          <p className="pain-lead">{copy.painLead}</p>
        </div>
        <div className="pain-body">
          {copy.painBody.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pain-quote">{copy.painQuote}</p>
          <div style={{ marginTop: 14 }}>
            <button type="button" className="cb-cta cta-secondary" onClick={onStart}>
              {`FIND OUT WHERE YOU STAND →`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
