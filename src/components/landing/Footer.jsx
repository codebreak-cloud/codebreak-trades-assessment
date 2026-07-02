export function Footer({ copy }) {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <img src="/assets/codebreak-logo.png" alt="Codebreak" className="footer-logo" />
        <p className="footer-legal">
          {copy.legal.map((line, i) => (
            <span key={line}>
              {line}
              {i < copy.legal.length - 1 && <br />}
            </span>
          ))}
        </p>
      </div>
      <div className="wrap footer-disclaimer-wrap">
        <p className="footer-disclaimer">{copy.disclaimer}</p>
      </div>
    </footer>
  );
}
