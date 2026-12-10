interface EmiTeaserSectionProps {
  onNavigate: (path: string) => void;
}

export function EmiTeaserSection({ onNavigate }: EmiTeaserSectionProps) {
  return (
    <section className="b360-emi-teaser-section" aria-label="Home Loan EMI Calculator">
      <div className="b360-emi-teaser-card">
        <div className="b360-emi-teaser-left">
          <div className="b360-emi-teaser-icon" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <rect x="4" y="3" width="20" height="22" rx="4" stroke="#103492" strokeWidth="1.75" />
              <rect x="7.5" y="6.5" width="13" height="4.5" rx="1.5" fill="#103492" fillOpacity="0.14" stroke="#103492" strokeWidth="1.2" />
              <circle cx="9.5" cy="15" r="1.3" fill="#09090B" />
              <circle cx="14" cy="15" r="1.3" fill="#09090B" />
              <circle cx="18.5" cy="15" r="1.3" fill="#103492" />
              <circle cx="9.5" cy="19.5" r="1.3" fill="#09090B" />
              <circle cx="14" cy="19.5" r="1.3" fill="#09090B" />
              <rect x="17" y="18.3" width="3.2" height="2.4" rx="1" fill="#103492" />
            </svg>
          </div>

          <div className="b360-emi-teaser-copy">
            <span className="b360-emi-teaser-kicker">HOME LOAN PLANNER</span>
            <h2 className="b360-emi-teaser-title">Calculate your home EMI</h2>
            <p className="b360-emi-teaser-sub">
              Estimate monthly EMIs, compare bank rates, and simulate prepayments in seconds.
            </p>
          </div>
        </div>

        <button
          type="button"
          className="b360-btn-primary b360-emi-teaser-btn"
          onClick={() => onNavigate('/emi-calculator')}
        >
          <span>Calculate EMI</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
