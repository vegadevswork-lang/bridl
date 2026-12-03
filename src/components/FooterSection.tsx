import { BlueSectionBackdrop } from './BlueSectionBackdrop';

export function FooterSection() {
  return (
    <footer className="b360-footer" aria-label="Bridl360 Footer">
      <BlueSectionBackdrop variant="skyline" />

      <div className="b360-footer-inner">
        <div className="b360-footer-cta-bar">
          <div>
            <h2 className="b360-footer-cta-title">
              Ready for direct developer access?
            </h2>
            <p className="b360-footer-cta-sub">
              Schedule a private portfolio walkthrough with zero buyer brokerage.
            </p>
          </div>
          <a href="#top" className="b360-footer-cta-btn">
            <span>Book Consultation</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="b360-footer-grid">
          <div className="b360-footer-brand-col">
            <a href="#top" className="b360-footer-brand" aria-label="Bridl360 Home">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="#FFFFFF" strokeWidth="1.75" />
                <circle cx="12" cy="12" r="4.5" stroke="#93C5FD" strokeWidth="1.75" />
                <path
                  d="M12 2V5.5M12 18.5V22M2 12H5.5M18.5 12H22"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span>Bridl360</span>
            </a>
            <p className="b360-footer-desc">
              Authorized real estate channel partner connecting buyers and
              institutional investors with premier apartments, villas, and
              Grade-A commercial spaces.
            </p>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Developments</h3>
            <ul className="b360-footer-links">
              <li><a href="#lifestyle">New Projects</a></li>
              <li><a href="#lifestyle">Residential Apartments</a></li>
              <li><a href="#lifestyle">Luxury Villas</a></li>
              <li><a href="#lifestyle">Commercial Spaces</a></li>
            </ul>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Corridors</h3>
            <ul className="b360-footer-links">
              <li><a href="#localities">Gachibowli</a></li>
              <li><a href="#localities">Jubilee Hills</a></li>
              <li><a href="#localities">Kokapet</a></li>
              <li><a href="#localities">Financial District</a></li>
            </ul>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Advisory Desk</h3>
            <ul className="b360-footer-links">
              <li><span>Financial District, Hyderabad</span></li>
              <li><a href="mailto:advisory@bridl360.com">advisory@bridl360.com</a></li>
              <li><a href="tel:+914048203600">+91 40 4820 3600</a></li>
            </ul>
          </div>
        </div>

        <div className="b360-footer-bottom">
          <span>© 2026 Bridl360 Advisory. All rights reserved.</span>
          <span>RERA Registered Channel Partner · Zero Buyer Brokerage</span>
        </div>
      </div>
    </footer>
  );
}
