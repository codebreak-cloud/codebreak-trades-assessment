const DELAYS = [0.1, 0.45, 0.8, 1.15, 1.5];

export function BootPhase({ lines }) {
  return (
    <div className="boot-panel">
      <div className="boot-lines">
        {lines.map((line, i) => (
          <div
            key={line.text}
            className={`boot-line${line.accent ? ' accent' : ''}`}
            style={{ animationDelay: `${DELAYS[i] ?? 0.1 * i}s` }}
          >
            {line.text} {line.ok && <span className="ok">OK</span>}
          </div>
        ))}
      </div>
      <div className="boot-bar-track">
        <div className="boot-bar-fill" />
      </div>
    </div>
  );
}
