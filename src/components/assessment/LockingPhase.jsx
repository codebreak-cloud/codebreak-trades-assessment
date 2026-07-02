const DELAYS = [0.1, 0.6, 1.1];

export function LockingPhase({ lines }) {
  return (
    <div className="locking-panel">
      <div className="locking-rings">
        <div className="locking-ring-outer" />
        <div className="locking-ring-inner" />
        <div className="locking-label">LOCKING</div>
        <div className="locking-crosshair-v" />
        <div className="locking-crosshair-h" />
      </div>
      <div className="locking-log">
        {lines.map((line, i) => (
          <div
            key={line}
            className="boot-line"
            style={{ animationDelay: `${DELAYS[i] ?? 0.1 * i}s`, color: i === lines.length - 1 ? 'var(--cb-yellow)' : undefined }}
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
