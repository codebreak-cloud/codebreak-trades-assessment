export function TopBar({ sector, onStart }) {
  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <img src="/assets/codebreak-logo.png" alt="Codebreak" className="topbar-logo" />
        <div className="topbar-right">
          <div className="status-chip">
            <span className="dot" />
            <span className="on">SYS.ONLINE</span>
            <span className="sep">//</span>
            <span>SECTOR: {sector}</span>
          </div>
          <button type="button" className="topbar-cta" onClick={onStart}>
            RUN ASSESSMENT →
          </button>
        </div>
      </div>
    </div>
  );
}
