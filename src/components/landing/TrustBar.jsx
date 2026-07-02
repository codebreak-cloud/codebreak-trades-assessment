// Each logo's source file has a different natural aspect ratio (wordmark vs
// square emblem), so a shared height keeps visual weight even instead of
// forcing every logo into an equal-width grid cell.
const LOGOS = [
  { src: '/assets/logo-city-install.svg', alt: 'City Install', height: 22 },
  { src: '/assets/logo-my-home-sheffield.svg', alt: 'My Home Sheffield', height: 40 },
  { src: '/assets/logo-core-material.svg', alt: 'Core Material Company', height: 56 },
  { src: '/assets/logo-lofty-solution.svg', alt: 'Lofty Solution', height: 50 },
];

export function TrustBar({ copy }) {
  return (
    <section className="trust">
      <div className="wrap trust-inner">
        <p className="trust-header">{copy.trustHeader}</p>
        <div className="logo-row">
          {LOGOS.map((logo) => (
            <div className="logo-cell" key={logo.alt}>
              <img src={logo.src} alt={logo.alt} style={{ height: logo.height }} />
            </div>
          ))}
        </div>
        <p className="trust-line">
          Over <span className="figure">{copy.trustFigure}</span> {copy.trustLine}
        </p>
      </div>
    </section>
  );
}
