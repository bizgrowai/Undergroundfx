import { SITE_ASSETS } from '../data/siteContent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer wrap">
      <div className="footer-top">
        <a href="#" className="logo-window footer-logo" aria-label="Back to top">
          <img
            src={SITE_ASSETS.logo}
            alt="Underground FX"
            width={2048}
            height={683}
            referrerPolicy="no-referrer"
          />
        </a>
        <p>AI Video Production &amp; Visual Effects</p>
        <a href="#quote" className="text-link">
          Start your next project
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {year} Underground FX.</span>
        <span>ROOTED IN HIP-HOP. BUILT BEYOND LIMITS.</span>
      </div>
    </footer>
  );
}
