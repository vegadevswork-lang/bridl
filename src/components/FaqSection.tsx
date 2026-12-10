import { useEffect, useState } from 'react';

interface FaqSectionProps {
  onNavigate?: (path: string) => void;
}

const HOME_FAQS = [
  {
    q: 'Do you charge any brokerage from home buyers in Hyderabad?',
    a: 'No. We charge zero buyer brokerage. As an official real estate channel partner, the builder pays our fee, and you get direct builder pricing.',
  },
  {
    q: 'Are all properties you show RERA-approved?',
    a: 'Yes. Bridl360 is a RERA-registered consultant ([TS-RERA Registration Number]). RERA is the government rule that protects your booking and timeline. We always advise buyers to verify the project RERA ID before paying any token.',
  },
  {
    q: 'How is Bridl360 different from calling multiple property agents?',
    a: 'Instead of dealing with ten agents pushing different projects, you get one dedicated guide. We understand your budget first, pick matching options, arrange your site visits, and stay with you until registration.',
  },
  {
    q: 'Which areas in Hyderabad do you cover?',
    a: 'We cover all major growth areas in Hyderabad, including Kokapet, Gachibowli, Financial District, Tellapur, Narsingi, Jubilee Hills, Kondapur, Kukatpally, and Bachupally.',
  },
  {
    q: 'Can you help with home loans and property registration too?',
    a: 'Yes. We help you compare home loan rates from top banks, check your EMI budget, and coordinate paperwork up to final registration and handover.',
  },
];

export function FaqSection({ onNavigate }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    const schemaId = 'b360-home-faq-schema';
    if (document.getElementById(schemaId)) return;
    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOME_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
    document.head.appendChild(script);
  }, []);

  return (
    <section className="b360-faq-section" id="faq" aria-labelledby="home-faq-heading">
      <div className="b360-faq-inner">
        <div className="b360-faq-head">
          <div>
            <span className="b360-pb-section-kicker">COMMON QUESTIONS</span>
            <h2 id="home-faq-heading" className="b360-section-heading">
              Questions Hyderabad Home Buyers Ask Us
            </h2>
            <p className="b360-section-subtitle">
              Clear, honest answers before you book a site visit.
            </p>
          </div>
          {onNavigate && (
            <button
              type="button"
              className="b360-btn-secondary"
              onClick={() => onNavigate('/playbook')}
            >
              <span>Read Buyer Playbook</span>
            </button>
          )}
        </div>

        <div className="b360-faq-list">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className={`b360-faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="b360-faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span>{item.q}</span>
                  <span className="b360-faq-plus" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && <p className="b360-faq-a">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
