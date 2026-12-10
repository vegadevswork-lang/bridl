import { BlueSectionBackdrop } from './BlueSectionBackdrop';

export function FooterSection() {
  return (
    <footer className="b360-footer" aria-label="Bridl360 Footer">
      <BlueSectionBackdrop variant="skyline" />

      <div className="b360-footer-inner">
        <div className="b360-footer-cta-bar">
          <div>
            <h2 className="b360-footer-cta-title">
              Ready to visit homes in Hyderabad?
            </h2>
            <p className="b360-footer-cta-sub">
              Talk to our team for honest advice and free site visits with zero buyer brokerage.
            </p>
          </div>
          <a href="/contact" className="b360-footer-cta-btn">
            <span>Book Free Site Visit</span>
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
            <a href="/" className="b360-footer-brand" aria-label="Bridl360 Home">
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
              Bridl360 is a RERA-registered property consultant in Hyderabad. We
              help you compare, visit, and buy the right flat, villa, or office
              with zero confusion.
            </p>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Properties</h3>
            <ul className="b360-footer-links">
              <li><a href="/projects?status=New%20Launch">New Projects</a></li>
              <li><a href="/projects?type=apartments">Flats &amp; Apartments</a></li>
              <li><a href="/projects?type=villas">Luxury Villas</a></li>
              <li><a href="/projects?type=commercial">Commercial Spaces</a></li>
            </ul>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Tools &amp; Guides</h3>
            <ul className="b360-footer-links">
              <li><a href="/services">Our Services</a></li>
              <li><a href="/emi-calculator">EMI Calculator</a></li>
              <li><a href="/playbook">Buyer Playbook</a></li>
              <li><a href="/about">About Bridl360</a></li>
            </ul>
          </div>

          <div className="b360-footer-col">
            <h3 className="b360-footer-col-title">Hyderabad Office</h3>
            <ul className="b360-footer-links">
              <li><span>303, JNTU Rd, beside Nexus Mall, KPHB Phase 6, Kukatpally, Hyderabad 500085</span></li>
              <li><span>Mon–Sun: 9:30 AM – 6:00 PM</span></li>
              <li><a href="mailto:connect@bridl360.in">connect@bridl360.in</a></li>
              <li><a href="tel:+919966696961">+91 99666 96961</a></li>
            </ul>
          </div>
        </div>

        <div className="b360-footer-bottom">
          <span>© 2026 Bridl360. All rights reserved.</span>
          <span>RERA Registered ([TS-RERA Registration Number]) · Zero Buyer Brokerage</span>
        </div>
      </div>
    </footer>
  );
}
