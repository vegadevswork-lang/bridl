import { useEffect, useRef, useState } from 'react';
import { BlueSectionBackdrop } from './BlueSectionBackdrop';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  context: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Bridl360 gave us direct access to pre-launch inventory in Kokapet without a single rupee in buyer brokerage. Every RERA document was verified upfront.',
    author: 'Karthik Reddy',
    context: '4 BHK · Kokapet',
  },
  {
    id: 't2',
    quote:
      'Their team compared three Tier-1 villa projects side-by-side and negotiated direct developer pricing we could not get on our own.',
    author: 'Ananya Sharma',
    context: 'Courtyard Villa · Tellapur',
  },
  {
    id: 't3',
    quote:
      'From shortlisting Grade-A office floors in Financial District to closing registration, the entire advisory process was transparent and effortless.',
    author: 'Vikramaditya Rao',
    context: 'Commercial Investor · Financial District',
  },
  {
    id: 't4',
    quote:
      'Zero pushy sales calls. Just clear floor-plan analysis, realistic appreciation data, and direct coordination with the builder’s leadership team.',
    author: 'Meera & Siddharth Nair',
    context: '3 BHK · Gachibowli',
  },
  {
    id: 't5',
    quote:
      'As an NRI buyer, having Bridl360 handle site walkthroughs, legal checks, and allotment formalities gave me complete peace of mind.',
    author: 'Rohan Deshmukh',
    context: 'Sky Residence · Jubilee Hills',
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const marqueeItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      ref={sectionRef}
      className="b360-testimonials-section"
      data-visible={isVisible}
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <BlueSectionBackdrop variant="compass360" />
      <div className="b360-testimonials-header">
        <div className="b360-heading-row">
          <span className="b360-heading-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.88 4 20 5.12 20 6.5V14.5C20 15.88 18.88 17 17.5 17H9L4.5 20.5V17C4.2 16.5 4 15.8 4 14.5V6.5Z"
                stroke="#09090B"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <line
                x1="8.5"
                y1="9.5"
                x2="15.5"
                y2="9.5"
                stroke="#103492"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="b360-hicon-line"
              />
              <line
                x1="8.5"
                y1="12.5"
                x2="12.8"
                y2="12.5"
                stroke="#103492"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="b360-hicon-line b360-hicon-d1"
              />
            </svg>
          </span>
          <h2 id="testimonials-heading" className="b360-section-heading">
            Client Stories
          </h2>
        </div>
        <p className="b360-section-subtitle">
          Hear from homeowners and investors who partnered with Bridl360.
        </p>
      </div>

      <div className="b360-marquee-viewport">
        <div className="b360-marquee-track">
          {marqueeItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className="b360-testimonial-card"
              aria-hidden={idx >= TESTIMONIALS.length}
            >
              <span className="b360-quote-mark" aria-hidden="true">
                “
              </span>
              <p className="b360-testimonial-quote">{item.quote}</p>
              <div className="b360-testimonial-author">
                <div className="b360-author-name">{item.author}</div>
                <div className="b360-author-context">{item.context}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
