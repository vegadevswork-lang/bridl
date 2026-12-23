import { useEffect, useRef, useState } from 'react';
import {
  PROJECTS_DATA,
  getProjectById,
  type ProjectItem,
  type PropertyType,
} from '../data/projects';
import { sendChatCallback } from '../lib/bridl360-crm';
import { validateLeadName, validateLeadPhone } from '../lib/validation';

interface ChatWidgetProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

interface QuickReply {
  label: string;
  action: string;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  replies?: QuickReply[];
  projects?: ProjectItem[];
  showCallbackForm?: boolean;
  whatsappUrl?: string;
}

const WHATSAPP_NUMBER = '919966696961';

function buildWhatsAppLink(summary: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
}

export function ChatWidget({ currentPath, onNavigate }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | PropertyType>('all');
  const [selectedLocality, setSelectedLocality] = useState('All');

  // Inline Quick Callback state
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbConsent, setCbConsent] = useState(true);
  const [honeypot, setHoneypot] = useState('');
  const [cbSubmitting, setCbSubmitting] = useState(false);
  const [formLoadedAt] = useState(() => Date.now());
  const [cbError, setCbError] = useState('');
  const [cbSubmitted, setCbSubmitted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const activeProject = currentPath.startsWith('/projects/')
    ? getProjectById(currentPath.replace('/projects/', ''))
    : undefined;

  const getInitialMessage = (): ChatMessage => {
    if (activeProject) {
      return {
        id: 'welcome-project',
        sender: 'bot',
        text: `Hi! Looking at ${activeProject.name} in ${activeProject.locality} (${activeProject.priceLabel})? How can our consultant help?`,
        replies: [
          { label: 'Book Site Visit / Callback', action: 'callback' },
          { label: 'WhatsApp About This', action: `wa_project:${activeProject.id}` },
          { label: 'Browse Other Projects', action: 'intent:find' },
        ],
      };
    }

    return {
      id: 'welcome-default',
      sender: 'bot',
      text: 'Hi! I’m the Bridl360 Property Assistant. How can I help you navigate Hyderabad real estate today?',
      replies: [
        { label: 'Find a Property', action: 'intent:find' },
        { label: 'Home Loans & NRI', action: 'intent:services' },
        { label: 'Request a Callback', action: 'callback' },
        { label: 'Chat on WhatsApp', action: 'wa_general' },
      ],
    };
  };

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    getInitialMessage(),
  ]);

  // Reset welcome message when user navigates to a new property detail page while closed
  useEffect(() => {
    if (!isOpen) {
      setMessages([getInitialMessage()]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPath]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, cbSubmitted]);

  const pushMessages = (...newMsgs: ChatMessage[]) => {
    setMessages((prev) => [...prev, ...newMsgs]);
  };

  const showMatches = (
    type: 'all' | PropertyType,
    locality: string,
    maxLakhs?: number,
    bhkKeyword?: string,
  ) => {
    const matches = PROJECTS_DATA.filter((p) => {
      if (type !== 'all' && p.propertyType !== type) return false;
      if (locality !== 'All' && p.locality.toLowerCase() !== locality.toLowerCase()) {
        return false;
      }
      if (maxLakhs !== undefined && p.priceLakhs > maxLakhs) return false;
      if (
        bhkKeyword &&
        !p.bhkOptions.some((b) => b.toLowerCase().includes(bhkKeyword))
      ) {
        return false;
      }
      return true;
    }).slice(0, 3);

    const summaryText = `Hi Bridl360, I am looking for ${
      type === 'all' ? 'properties' : type
    } in ${locality === 'All' ? 'Hyderabad' : locality}. Please share details.`;

    if (matches.length === 0) {
      pushMessages({
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `I didn’t find an exact match for ${
          type === 'all' ? 'that filter' : type
        } in ${locality}, but our consultants have off-market & pre-launch inventory. Want a tailored shortlist?`,
        replies: [
          { label: 'Request Callback', action: 'callback' },
          { label: 'View All Projects', action: 'nav:/projects' },
          { label: 'Start Over', action: 'restart' },
        ],
        whatsappUrl: buildWhatsAppLink(summaryText),
      });
      return;
    }

    pushMessages({
      id: `bot-${Date.now()}`,
      sender: 'bot',
      text: `Here are ${matches.length} RERA-verified match${
        matches.length > 1 ? 'es' : ''
      } for you:`,
      projects: matches,
      replies: [
        { label: 'Enquire', action: 'callback' },
        { label: 'Search Again', action: 'intent:find' },
      ],
      whatsappUrl: buildWhatsAppLink(summaryText),
    });
  };

  const handleAction = (action: string, userLabel?: string) => {
    const userMsg: ChatMessage | null = userLabel
      ? { id: `u-${Date.now()}`, sender: 'user', text: userLabel }
      : null;

    if (action === 'restart') {
      setSelectedType('all');
      setSelectedLocality('All');
      setCbSubmitted(false);
      setMessages([getInitialMessage()]);
      return;
    }

    if (action.startsWith('nav:')) {
      const path = action.replace('nav:', '');
      if (userMsg) pushMessages(userMsg);
      onNavigate(path);
      setIsOpen(false);
      return;
    }

    if (action === 'wa_general') {
      window.open(
        buildWhatsAppLink(
          'Hi Bridl360, I would like a real estate consultation for Hyderabad.',
        ),
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }

    if (action.startsWith('wa_project:')) {
      const pid = action.replace('wa_project:', '');
      const proj = getProjectById(pid);
      const msg = proj
        ? `Hi Bridl360, I am interested in ${proj.name} (${proj.locality}, ${proj.priceLabel}). Please share floor plans & pricing.`
        : 'Hi Bridl360, I would like property details.';
      window.open(buildWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
      return;
    }

    if (action === 'callback') {
      setCbSubmitted(false);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Leave your name and phone number below—a Bridl360 property consultant will call you back shortly:',
        showCallbackForm: true,
      };
      pushMessages(...(userMsg ? [userMsg, botMsg] : [botMsg]));
      return;
    }

    if (action === 'intent:services') {
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'We offer multi-bank Home Loan Consultation (8.35%* onwards), NRI Services (live video tours & FEMA/POA support), and After-Sales Assistance.',
        replies: [
          { label: 'Open Services Page', action: 'nav:/services' },
          { label: 'Request Finance Callback', action: 'callback' },
          { label: 'Find a Property', action: 'intent:find' },
        ],
      };
      pushMessages(...(userMsg ? [userMsg, botMsg] : [botMsg]));
      return;
    }

    if (action === 'intent:find') {
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'What kind of property are you looking for?',
        replies: [
          { label: 'Apartments', action: 'type:apartments' },
          { label: 'Villas', action: 'type:villas' },
          { label: 'Commercial Spaces', action: 'type:commercial' },
        ],
      };
      pushMessages(...(userMsg ? [userMsg, botMsg] : [botMsg]));
      return;
    }

    if (action.startsWith('type:')) {
      const t = action.replace('type:', '') as PropertyType;
      setSelectedType(t);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Which Hyderabad corridor do you prefer?',
        replies: [
          { label: 'Kokapet', action: `loc:Kokapet:${t}` },
          { label: 'Gachibowli', action: `loc:Gachibowli:${t}` },
          { label: 'Financial District', action: `loc:Financial District:${t}` },
          { label: 'Jubilee Hills', action: `loc:Jubilee Hills:${t}` },
          { label: 'Tellapur', action: `loc:Tellapur:${t}` },
          { label: 'All Hyderabad', action: `loc:All:${t}` },
        ],
      };
      pushMessages(...(userMsg ? [userMsg, botMsg] : [botMsg]));
      return;
    }

    if (action.startsWith('loc:')) {
      const [, loc, tRaw] = action.split(':');
      const t = (tRaw as 'all' | PropertyType) || selectedType;
      setSelectedLocality(loc);
      if (userMsg) pushMessages(userMsg);
      showMatches(t, loc);
    }
  };

  // Lightweight deterministic keyword parser (No LLMs)
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    const q = raw.toLowerCase();
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: raw,
    };
    setInput('');

    // Service / contact intents
    if (q.includes('loan') || q.includes('emi') || q.includes('bank')) {
      pushMessages(userMsg, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Our Home Loan Consultation desk compares SBI, HDFC, ICICI & Axis rates with 72-hour eligibility checks.',
        replies: [
          { label: 'View Loan Services', action: 'nav:/services' },
          { label: 'Request Loan Callback', action: 'callback' },
        ],
      });
      return;
    }

    if (q.includes('nri') || q.includes('usa') || q.includes('dubai') || q.includes('poa')) {
      pushMessages(userMsg, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Our NRI Desk handles live HD video tours, FEMA-compliant NRE/NRO structuring, and digital POA execution.',
        replies: [
          { label: 'View NRI Services', action: 'nav:/services' },
          { label: 'Chat on WhatsApp', action: 'wa_general' },
        ],
      });
      return;
    }

    if (q.includes('office') || q.includes('address') || q.includes('kphb') || q.includes('map')) {
      pushMessages(userMsg, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'Our consultation office is at Flat No 303, Geetanjali Towers, Beside Nexus Mall, JNTU Road, KPHB 6th Phase, Kukatpally, Hyderabad 500085. Phone/WhatsApp: +91 99666 96961.',
        replies: [
          { label: 'Open Contact Page', action: 'nav:/contact' },
          { label: 'Chat on WhatsApp', action: 'wa_general' },
        ],
      });
      return;
    }

    if (q.includes('call') || q.includes('contact') || q.includes('phone') || q.includes('price') || q.includes('visit')) {
      setCbSubmitted(false);
      setCbError('');
      pushMessages(userMsg, {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: 'I can connect you directly with a Bridl360 consultant right here:',
        showCallbackForm: true,
        whatsappUrl: buildWhatsAppLink(`Hi Bridl360, ${raw}`),
      });
      return;
    }

    // Property search extraction
    let detectedType: 'all' | PropertyType = 'all';
    if (q.includes('villa')) detectedType = 'villas';
    else if (q.includes('commercial') || q.includes('retail') || q.includes('space')) detectedType = 'commercial';
    else if (q.includes('apt') || q.includes('apartment') || q.includes('flat') || q.includes('bhk')) detectedType = 'apartments';

    const localities = [
      'Kokapet',
      'Gachibowli',
      'Financial District',
      'Jubilee Hills',
      'Tellapur',
      'Kondapur',
      'Kukatpally',
      'Banjara Hills',
      'Madhapur',
      'Narsingi',
      'Puppalaguda',
      'Shankarpally',
      'Kollur',
      'Nallagandla',
      'Tukkuguda',
    ];
    const detectedLoc =
      localities.find((loc) => q.includes(loc.toLowerCase())) ?? 'All';

    let maxLakhs: number | undefined;
    const crMatch = q.match(/(\d+(?:\.\d+)?)\s*cr/);
    if (crMatch) {
      maxLakhs = Math.round(parseFloat(crMatch[1]) * 100);
    }

    let bhkKey: string | undefined;
    const bhkMatch = q.match(/([234])\s*bhk/);
    if (bhkMatch) bhkKey = `${bhkMatch[1]} bhk`;

    pushMessages(userMsg);
    showMatches(detectedType, detectedLoc, maxLakhs, bhkKey);
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErr =
      validateLeadName(cbName) || validateLeadPhone(cbPhone, '+91');
    if (validationErr) {
      setCbError(validationErr);
      return;
    }

    setCbSubmitting(true);
    setCbError('');

    const lastUserMsg = [...messages]
      .reverse()
      .find((m) => m.sender === 'user')?.text;

    const contextSummary =
      lastUserMsg ||
      (activeProject
        ? `Interested in ${activeProject.name} (${activeProject.locality})`
        : selectedLocality !== 'All' || selectedType !== 'all'
          ? `${selectedType} in ${selectedLocality}`
          : undefined);

    const res = await sendChatCallback({
      name: cbName.trim(),
      phone: cbPhone.trim(),
      lastQuestion: contextSummary,
      consent: cbConsent,
      company_website: honeypot,
      formLoadedAt,
    });

    setCbSubmitting(false);
    if (!res.ok) {
      setCbError(res.error || 'Could not submit request. Please try again.');
      return;
    }
    setCbSubmitted(true);
  };

  return (
    <div className="b360-chat-root">
      {isOpen && (
        <section
          className="b360-chat-window"
          aria-label="Bridl360 Property Assistant"
        >
          <header className="b360-chat-header">
            <div className="b360-chat-head-info">
              <span className="b360-chat-avatar" aria-hidden="true">
                360°
              </span>
              <div>
                <div className="b360-chat-title">Bridl360 Assistant</div>
                <div className="b360-chat-status">
                  <span className="b360-chat-online-dot" aria-hidden="true" />
                  <span>Property Advisory · Instant</span>
                </div>
              </div>
            </div>

            <div className="b360-chat-head-actions">
              <button
                type="button"
                className="b360-chat-icon-btn"
                onClick={() => handleAction('restart')}
                title="Reset chat"
                aria-label="Reset conversation"
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 8A5.5 5.5 0 1 1 4.1 11.9M2.5 12V8.5H6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="b360-chat-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M4 4L12 12M12 4L4 12"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
          </header>

          <div className="b360-chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="b360-chat-msg-group"
                data-sender={msg.sender}
              >
                <div className="b360-chat-bubble" data-sender={msg.sender}>
                  {msg.text}
                </div>

                {/* Live Matching Project Cards inside Chat */}
                {msg.projects && msg.projects.length > 0 && (
                  <div className="b360-chat-projects">
                    {msg.projects.map((p) => (
                      <div key={p.id} className="b360-chat-proj-card">
                        <img
                          src={p.image}
                          alt={p.imageAlt}
                          className="b360-chat-proj-img"
                        />
                        <div className="b360-chat-proj-info">
                          <div className="b360-chat-proj-name">{p.name}</div>
                          <div className="b360-chat-proj-meta">
                            {p.locality} · {p.priceLabel}
                          </div>
                          <button
                            type="button"
                            className="b360-chat-proj-btn"
                            onClick={() => {
                              onNavigate(`/projects/${p.id}`);
                              setIsOpen(false);
                            }}
                          >
                            View Details →
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Inline Quick Callback Form */}
                {msg.showCallbackForm && (
                  <div className="b360-chat-cb-box">
                    {cbSubmitted ? (
                      <div className="b360-chat-cb-done">
                        Callback confirmed for <strong>{cbName}</strong> ({cbPhone}).
                      </div>
                    ) : (
                      <form onSubmit={handleCallbackSubmit} className="b360-chat-cb-form">
                        <input
                          type="text"
                          required
                          value={cbName}
                          onChange={(e) => setCbName(e.target.value)}
                          placeholder="Your Name"
                        />
                        <input
                          type="tel"
                          required
                          value={cbPhone}
                          onChange={(e) => setCbPhone(e.target.value)}
                          placeholder="Phone Number (+91...)"
                        />
                        <input
                          type="text"
                          name="company_website"
                          value={honeypot}
                          onChange={(e) => setHoneypot(e.target.value)}
                          tabIndex={-1}
                          autoComplete="off"
                          style={{ display: 'none' }}
                          aria-hidden="true"
                        />
                        <label
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '6px',
                            fontSize: '11px',
                            color: '#475569',
                            lineHeight: 1.35,
                            cursor: 'pointer',
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={cbConsent}
                            onChange={(e) => setCbConsent(e.target.checked)}
                            required
                            style={{ width: 'auto', marginTop: '2px' }}
                          />
                          <span>
                            I authorize Bridl360 consultants to contact me via phone,
                            WhatsApp, or email.
                          </span>
                        </label>
                        {cbError && (
                          <div style={{ fontSize: '11px', color: '#dc2626', fontWeight: 600 }}>
                            {cbError}
                          </div>
                        )}
                        <button
                          type="submit"
                          disabled={cbSubmitting}
                          className="b360-chat-cb-submit"
                        >
                          {cbSubmitting ? 'Sending...' : 'Request Callback'}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* WhatsApp Handoff Pill */}
                {msg.whatsappUrl && (
                  <a
                    href={msg.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="b360-chat-wa-link"
                  >
                    Continue on WhatsApp (+91 99666 96961) ↗
                  </a>
                )}

                {/* Quick Reply Chips */}
                {msg.replies && msg.replies.length > 0 && (
                  <div className="b360-chat-replies">
                    {msg.replies.map((r) => (
                      <button
                        key={r.label}
                        type="button"
                        className="b360-chat-reply-btn"
                        onClick={() => handleAction(r.action, r.label)}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleTextSubmit} className="b360-chat-input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Try: 3 bhk in kokapet under 3 cr"
              className="b360-chat-input"
              aria-label="Ask Bridl360 Assistant"
            />
            <button
              type="submit"
              className="b360-chat-send-btn"
              aria-label="Send message"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2.5 8H13.5M13.5 8L9 3.5M13.5 8L9 12.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating Bottom-Right Circular Launcher */}
      <button
        type="button"
        className="b360-chat-launcher"
        data-open={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Bridl360 Assistant' : 'Open Bridl360 Assistant'}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 6.5C4 5.12 5.12 4 6.5 4H17.5C18.88 4 20 5.12 20 6.5V14.5C20 15.88 18.88 17 17.5 17H9L4.5 20.5V17C4.2 16.5 4 15.8 4 14.5V6.5Z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="10.5" r="1.2" fill="currentColor" />
            <circle cx="12" cy="10.5" r="1.2" fill="currentColor" />
            <circle cx="15" cy="10.5" r="1.2" fill="currentColor" />
          </svg>
        )}
        {!isOpen && <span className="b360-chat-badge-dot" aria-hidden="true" />}
      </button>
    </div>
  );
}
