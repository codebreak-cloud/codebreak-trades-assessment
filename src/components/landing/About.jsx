import { useEffect, useRef } from 'react';

const VIDEO_TIME_KEY = 'cb-joel-video-time';

export function About({ copy }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;

    v.muted = true;
    v.defaultMuted = true;

    try {
      const t = parseFloat(localStorage.getItem(VIDEO_TIME_KEY));
      if (!Number.isNaN(t) && t > 0) {
        v.addEventListener(
          'loadedmetadata',
          () => {
            if (t < v.duration) v.currentTime = t;
          },
          { once: true }
        );
      }
    } catch {
      // localStorage unavailable — ignore, playback still works
    }

    let last = 0;
    const onTimeUpdate = () => {
      const now = Date.now();
      if (now - last > 800) {
        last = now;
        try {
          localStorage.setItem(VIDEO_TIME_KEY, String(v.currentTime));
        } catch {
          // ignore
        }
      }
    };
    v.addEventListener('timeupdate', onTimeUpdate);

    const tryPlay = () => {
      v.muted = true;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    if (v.readyState >= 2) tryPlay();
    else v.addEventListener('canplay', tryPlay, { once: true });

    let io;
    try {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && tryPlay()),
        { threshold: 0.15 }
      );
      io.observe(v);
    } catch {
      // IntersectionObserver unsupported — video still autoplays on load
    }
    window.addEventListener('pointerdown', tryPlay, { once: true });

    return () => {
      v.removeEventListener('timeupdate', onTimeUpdate);
      window.removeEventListener('pointerdown', tryPlay);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <section className="about">
      <div className="wrap">
        <div className="about-media">
          <span className="hud-bracket tl" style={{ width: 24, height: 24 }} />
          <span className="hud-bracket tr" style={{ width: 24, height: 24 }} />
          <span className="hud-bracket bl" style={{ width: 24, height: 24 }} />
          <span className="hud-bracket br" style={{ width: 24, height: 24 }} />
          <div className="about-rec-tag">
            <span className="dot" />
            REC // ID: JOEL STONE
          </div>
          <video ref={videoRef} src="/assets/joel-stage.mp4" autoPlay muted loop playsInline preload="auto" />
        </div>
        <div>
          <p className="section-kicker">{copy.aboutKicker}</p>
          <h2 className="section-h2">{copy.aboutH2}</h2>
          <div className="about-body">
            {copy.aboutBody.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="about-signature">{copy.aboutSignature}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
