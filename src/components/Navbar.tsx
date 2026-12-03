const NAV_LINKS = [
  { label: 'Developments', href: '#developments' },
  { label: 'Apartments', href: '#apartments' },
  { label: 'Villas', href: '#villas' },
  { label: 'Commercial', href: '#commercial' },
];

export function Navbar() {
  return (
    <header className="b360-nav">
      <a href="#top" className="b360-brand" aria-label="Bridl360 Home">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="20"
            height="20"
            rx="5"
            stroke="#09090B"
            strokeWidth="1.75"
          />
          <circle
            cx="12"
            cy="12"
            r="4.5"
            stroke="#103492"
            strokeWidth="1.75"
          />
          <path
            d="M12 2V5.5M12 18.5V22M2 12H5.5M18.5 12H22"
            stroke="#09090B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span>Bridl360</span>
      </a>

      <nav aria-label="Primary navigation">
        <ul className="b360-nav-links">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="b360-nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className="b360-nav-cta"
        onClick={() => {
          const el = document.getElementById('developments');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        Book Consultation
      </button>
    </header>
  );
}
