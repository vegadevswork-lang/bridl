import { useState } from 'react';

interface NavbarProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}



const NAV_LINKS = [
  { label: 'Projects', href: '/projects', isRoute: true },
  { label: 'List Property', href: '/add-property', isRoute: true },
  { label: 'Services', href: '/services', isRoute: true },
  { label: 'EMI Calculator', href: '/emi-calculator', isRoute: true },
  { label: 'Buyer Playbook', href: '/playbook', isRoute: true },
  { label: 'About Us', href: '/about', isRoute: true },
];

export function Navbar({ currentPath = '/', onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isRoute: boolean,
  ) => {
    setIsMenuOpen(false);

    if (isRoute && onNavigate) {
      e.preventDefault();
      onNavigate(href);
      return;
    }

    if (!isRoute && currentPath !== '/' && onNavigate) {
      e.preventDefault();
      onNavigate('/');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  return (
    <header className="b360-nav-wrap">
      <div className="b360-nav">
        <a
          href="/"
          className="b360-brand"
          aria-label="Bridl360 Home"
          onClick={(e) => {
            setIsMenuOpen(false);
            if (onNavigate) {
              e.preventDefault();
              onNavigate('/');
            }
          }}
        >
          <img
            src="/assets/logo-blue.png"
            alt=""
            width={24}
            height={28}
            style={{ width: '24px', height: '28px', objectFit: 'contain' }}
            aria-hidden="true"
          />
          <span>Bridl360</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="b360-nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="b360-nav-link"
                  data-active={item.isRoute && currentPath === item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.isRoute)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="b360-nav-actions">
          <button
            type="button"
            className="b360-nav-cta"
            onClick={() => {
              setIsMenuOpen(false);
              if (onNavigate) {
                onNavigate('/contact');
              } else {
                const el = document.getElementById('developments');
                el?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Contact Us
          </button>

          <button
            type="button"
            className="b360-hamburger-btn"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      {isMenuOpen && (
        <nav className="b360-mobile-menu" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="b360-mobile-link"
              data-active={item.isRoute && currentPath === item.href}
              onClick={(e) => handleLinkClick(e, item.href, item.isRoute)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="/contact"
            className="b360-mobile-link"
            data-active={currentPath === '/contact'}
            onClick={(e) => handleLinkClick(e, '/contact', true)}
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}