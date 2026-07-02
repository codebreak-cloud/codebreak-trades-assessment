export function Readings({ copy }) {
  return (
    <section className="readings">
      <div className="wrap">
        <div className="readings-header">
          <p className="section-kicker">{copy.readingsKicker}</p>
          <h2>{copy.readingsH2}</h2>
        </div>
        <div className="reading-grid">
          {copy.readings.map((r) => (
            <div className="reading-card" key={r.tag}>
              <div className="reading-tag">{r.tag}</div>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
