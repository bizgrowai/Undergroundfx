import { Menu, X } from 'lucide-react';
import { SITE_ASSETS } from '../data/siteContent';

interface HeaderProps {
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function Header({
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#" className="logo-window" aria-label="Underground FX home">
        <img
          src={SITE_ASSETS.logo}
          alt="Underground FX"
          width={2048}
          height={683}
          referrerPolicy="no-referrer"
        />
      </a>

      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#services">What we do</a>
        <a href="#approach">The approach</a>
        <a href="#faq">FAQs</a>
      </nav>

      <a href="#quote" className="button button-small header-quote">
        Request a quote
      </a>

      <button
        type="button"
        className="mobile-toggle"
        aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation"
        onClick={onToggleMobileMenu}
      >
        {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      {mobileMenuOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <a href="#services" onClick={onCloseMobileMenu}>
            What we do
          </a>
          <a href="#approach" onClick={onCloseMobileMenu}>
            The approach
          </a>
          <a href="#faq" onClick={onCloseMobileMenu}>
            FAQs
          </a>
          <a href="#quote" onClick={onCloseMobileMenu}>
            Request a quote
          </a>
        </nav>
      )}
    </header>
  );
}
