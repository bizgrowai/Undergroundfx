import { Fragment } from 'react';
import { DISCIPLINES, SITE_ASSETS } from '../data/siteContent';

export function Hero() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero-image"
          src={SITE_ASSETS.musicVideo}
          alt=""
          fetchPriority="high"
          width={1672}
          height={941}
          referrerPolicy="no-referrer"
        />
        <div className="hero-shade" />

        <div className="hero-content wrap">
          <div className="eyebrow">
            <span className="line" /> AI VIDEO PRODUCTION &amp; VISUAL EFFECTS
          </div>
          <h1 id="hero-title">
            YOUR SOUND.
            <br />
            A WHOLE
            <br />
            <span>NEW WORLD.</span>
          </h1>
          <p>
            Cinematic music videos. Reality-bending effects.
            <br className="desktop-break" /> Visuals that hit as hard as your music.
          </p>
          <div className="hero-actions">
            <a href="#quote" className="button">
              Let’s create your next visual
            </a>
            <a href="#services" className="text-link">
              Explore the services
            </a>
          </div>
        </div>

        <div className="hero-foot wrap">
          <span>ROOTED IN HIP-HOP. BUILT BEYOND LIMITS.</span>
          <span className="hero-index">
            UNDERGROUND FX <span>/</span> AI VIDEO &amp; VFX
          </span>
        </div>

        <div className="frame-mark frame-mark-top" aria-hidden="true" />
        <div className="frame-mark frame-mark-bottom" aria-hidden="true" />
      </section>

      <div className="discipline-strip" aria-label="Our creative disciplines">
        {DISCIPLINES.map((discipline, index) => (
          <Fragment key={discipline}>
            <span>{discipline}</span>
            {index < DISCIPLINES.length - 1 && <i aria-hidden="true">✦</i>}
          </Fragment>
        ))}
      </div>
    </>
  );
}
