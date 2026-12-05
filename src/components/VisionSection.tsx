import { Layers } from 'lucide-react';
import { SITE_ASSETS } from '../data/siteContent';

export function VisionSection() {
  return (
    <section className="vision-section" aria-labelledby="vision-title">
      <div className="vision-image">
        <img
          src={SITE_ASSETS.visualEffects}
          alt="A surreal blue-lit scene built around a hip-hop artist"
          loading="lazy"
          width={1448}
          height={1086}
          referrerPolicy="no-referrer"
        />
        <div className="vision-image-label">
          <span>IMAGINATION</span>
          <span>AMPLIFIED.</span>
        </div>
      </div>

      <div className="vision-copy">
        <p className="eyebrow">FOR ARTISTS WITH A VISION</p>
        <h2 id="vision-title">
          THE CULTURE.
          <br />
          THE ENERGY.
          <br />
          <span>YOUR WORLD.</span>
        </h2>
        <p>
          Underground FX is built for artists who hear more than a song. You see a scene. A mood. A
          whole universe.
        </p>
        <p>
          We bring that vision into focus through AI video production and visual effects, with
          hip-hop at the heart of the creative direction.
        </p>
        <div className="vision-detail">
          <Layers size={22} aria-hidden="true" />
          <span>
            From the main video to your next teaser,
            <br />
            one visual identity across the release.
          </span>
        </div>
        <a href="#quote" className="text-link">
          Tell us what you’re imagining
        </a>
      </div>
    </section>
  );
}
