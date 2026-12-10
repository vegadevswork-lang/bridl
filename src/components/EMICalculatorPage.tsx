import { useMemo, useState } from 'react';
import { Navbar } from './Navbar';
import { FooterSection } from './FooterSection';

interface EMICalculatorPageProps {
  onNavigate: (path: string) => void;
}

interface AmortizationYear {
  year: number;
  openingBalance: number;
  principalPaid: number;
  interestPaid: number;
  extraPaid: number;
  closingBalance: number;
}

const BANK_PRESETS = [
  { name: 'SBI', rate: 8.5 },
  { name: 'HDFC Bank', rate: 8.7 },
  { name: 'ICICI Bank', rate: 8.75 },
  { name: 'Axis Bank', rate: 8.8 },
];

const TENURE_PRESETS = [10, 15, 20, 25, 30];

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatCompactINR(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} L`;
  }
  return formatINR(amount);
}

function clamp(val: number, min: number, max: number): number {
  if (Number.isNaN(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function EMICalculatorPage({ onNavigate }: EMICalculatorPageProps) {
  const [inputMode, setInputMode] = useState<'loan' | 'property'>('property');
  const [propertyPrice, setPropertyPrice] = useState(15000000); // ₹1.50 Cr
  const [downPaymentPct, setDownPaymentPct] = useState(20); // 20%
  const [directLoanAmount, setDirectLoanAmount] = useState(12000000); // ₹1.20 Cr
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  // Trending Smart Prepayment Simulator
  const [showPrepayment, setShowPrepayment] = useState(true);
  const [extraMonthly, setExtraMonthly] = useState(10000);
  const [annualLumpSum, setAnnualLumpSum] = useState(100000);

  const principal =
    inputMode === 'property'
      ? Math.round(propertyPrice * (1 - downPaymentPct / 100))
      : directLoanAmount;

  const downPaymentAmount =
    inputMode === 'property' ? Math.round(propertyPrice * (downPaymentPct / 100)) : 0;

  const calc = useMemo(() => {
    const P = Math.max(100000, principal);
    const r = interestRate / 12 / 100;
    const n = tenureYears * 12;

    const factor = Math.pow(1 + r, n);
    const emi = r === 0 ? P / n : (P * r * factor) / (factor - 1);
    const baseTotalPayable = emi * n;
    const baseTotalInterest = Math.max(0, baseTotalPayable - P);

    // Run month-by-month simulation (with & without prepayment)
    const activeExtraMonthly = showPrepayment ? Math.max(0, extraMonthly) : 0;
    const activeAnnualLump = showPrepayment ? Math.max(0, annualLumpSum) : 0;

    let balance = P;
    let totalInterestWithPrepay = 0;
    let monthsTaken = 0;
    const schedule: AmortizationYear[] = [];

    let yearIdx = 1;
    let yearOpening = P;
    let yearPrincipal = 0;
    let yearInterest = 0;
    let yearExtra = 0;

    for (let m = 1; m <= n && balance > 0.5; m++) {
      const interestForMonth = balance * r;
      let scheduledPrincipal = emi - interestForMonth;
      if (scheduledPrincipal > balance) {
        scheduledPrincipal = balance;
      }

      let extraForMonth = activeExtraMonthly + (m % 12 === 0 ? activeAnnualLump : 0);
      const remainingAfterScheduled = Math.max(0, balance - scheduledPrincipal);
      if (extraForMonth > remainingAfterScheduled) {
        extraForMonth = remainingAfterScheduled;
      }

      balance = Math.max(0, balance - scheduledPrincipal - extraForMonth);
      totalInterestWithPrepay += interestForMonth;
      yearPrincipal += scheduledPrincipal;
      yearInterest += interestForMonth;
      yearExtra += extraForMonth;
      monthsTaken = m;

      if (m % 12 === 0 || balance <= 0.5) {
        schedule.push({
          year: yearIdx,
          openingBalance: yearOpening,
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          extraPaid: yearExtra,
          closingBalance: balance,
        });
        yearIdx += 1;
        yearOpening = balance;
        yearPrincipal = 0;
        yearInterest = 0;
        yearExtra = 0;
      }
    }

    const interestSaved = Math.max(0, baseTotalInterest - totalInterestWithPrepay);
    const monthsSaved = Math.max(0, n - monthsTaken);
    const totalPayable = P + totalInterestWithPrepay;

    // Donut chart geometry (r = 76, circumference ≈ 477.52)
    const radius = 76;
    const circumference = 2 * Math.PI * radius;
    const principalRatio = totalPayable > 0 ? P / totalPayable : 0.5;
    const principalArc = principalRatio * circumference;
    const interestArc = circumference - principalArc;

    // Recommended gross monthly income (FOIR 45%)
    const recommendedIncome = (emi + activeExtraMonthly) / 0.45;

    return {
      emi,
      principal: P,
      baseTotalInterest,
      totalInterest: totalInterestWithPrepay,
      totalPayable,
      interestSaved,
      monthsSaved,
      monthsTaken,
      schedule,
      radius,
      circumference,
      principalArc,
      interestArc,
      principalPct: Math.round(principalRatio * 100),
      interestPct: 100 - Math.round(principalRatio * 100),
      recommendedIncome,
    };
  }, [principal, interestRate, tenureYears, showPrepayment, extraMonthly, annualLumpSum]);

  const savedYears = Math.floor(calc.monthsSaved / 12);
  const savedRemMonths = calc.monthsSaved % 12;

  return (
    <div className="b360-emi-page">
      <section className="b360-emi-hero">
        <div className="b360-arch-grid" aria-hidden="true" />
        <Navbar currentPath="/emi-calculator" onNavigate={onNavigate} />

        <div className="b360-emi-hero-inner">
          <div className="b360-breadcrumb">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>EMI Calculator</span>
          </div>

          <div className="b360-emi-hero-row">
            <div>
              <h1 className="b360-emi-title">
                Smart Home Loan EMI &amp; Prepayment Planner.
              </h1>
              <p className="b360-emi-sub">
                Model your monthly outflow in real time, compare indicative bank
                interest rates, and simulate prepayments to cut years off your
                home loan.
              </p>
            </div>

            <div className="b360-emi-mode-tabs" role="tablist" aria-label="Calculator input mode">
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === 'property'}
                className={`b360-emi-mode-tab ${inputMode === 'property' ? 'is-active' : ''}`}
                onClick={() => setInputMode('property')}
              >
                By Property Price
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={inputMode === 'loan'}
                className={`b360-emi-mode-tab ${inputMode === 'loan' ? 'is-active' : ''}`}
                onClick={() => setInputMode('loan')}
              >
                Direct Loan Amount
              </button>
            </div>
          </div>
        </div>
      </section>

      <main className="b360-emi-main">
        <div className="b360-emi-grid">
          {/* Left Column: Interactive Controls */}
          <div className="b360-emi-controls-card">
            {inputMode === 'property' ? (
              <>
                {/* Property Price */}
                <div className="b360-emi-field">
                  <div className="b360-emi-field-head">
                    <label htmlFor="emi-prop-price" className="b360-emi-label">
                      Property Price
                    </label>
                    <div className="b360-emi-input-pill">
                      <span>₹</span>
                      <input
                        id="emi-prop-price"
                        type="number"
                        min={2000000}
                        max={150000000}
                        step={500000}
                        value={propertyPrice}
                        onChange={(e) =>
                          setPropertyPrice(clamp(Number(e.target.value), 2000000, 150000000))
                        }
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    className="b360-emi-slider"
                    min={2500000}
                    max={100000000}
                    step={500000}
                    value={clamp(propertyPrice, 2500000, 100000000)}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    aria-label="Property Price Slider"
                  />
                  <div className="b360-emi-range-hints">
                    <span>₹25 L</span>
                    <span className="b360-emi-range-current">{formatCompactINR(propertyPrice)}</span>
                    <span>₹10 Cr</span>
                  </div>
                </div>

                {/* Down Payment */}
                <div className="b360-emi-field">
                  <div className="b360-emi-field-head">
                    <label htmlFor="emi-down-pct" className="b360-emi-label">
                      Down Payment ({downPaymentPct}%)
                    </label>
                    <span className="b360-emi-computed-val">
                      {formatCompactINR(downPaymentAmount)} · Loan {formatCompactINR(principal)}
                    </span>
                  </div>
                  <input
                    id="emi-down-pct"
                    type="range"
                    className="b360-emi-slider"
                    min={10}
                    max={50}
                    step={5}
                    value={downPaymentPct}
                    onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                    aria-label="Down Payment Percentage Slider"
                  />
                  <div className="b360-emi-range-hints">
                    <span>10% Min</span>
                    <span>20% Standard</span>
                    <span>50%</span>
                  </div>
                </div>
              </>
            ) : (
              /* Direct Loan Amount */
              <div className="b360-emi-field">
                <div className="b360-emi-field-head">
                  <label htmlFor="emi-direct-loan" className="b360-emi-label">
                    Home Loan Amount
                  </label>
                  <div className="b360-emi-input-pill">
                    <span>₹</span>
                    <input
                      id="emi-direct-loan"
                      type="number"
                      min={500000}
                      max={100000000}
                      step={100000}
                      value={directLoanAmount}
                      onChange={(e) =>
                        setDirectLoanAmount(clamp(Number(e.target.value), 500000, 100000000))
                      }
                    />
                  </div>
                </div>
                <input
                  type="range"
                  className="b360-emi-slider"
                  min={1000000}
                  max={80000000}
                  step={500000}
                  value={clamp(directLoanAmount, 1000000, 80000000)}
                  onChange={(e) => setDirectLoanAmount(Number(e.target.value))}
                  aria-label="Loan Amount Slider"
                />
                <div className="b360-emi-range-hints">
                  <span>₹10 L</span>
                  <span className="b360-emi-range-current">{formatCompactINR(directLoanAmount)}</span>
                  <span>₹8 Cr</span>
                </div>
              </div>
            )}

            {/* Interest Rate + Bank Presets */}
            <div className="b360-emi-field">
              <div className="b360-emi-field-head">
                <label htmlFor="emi-rate" className="b360-emi-label">
                  Interest Rate (p.a.)
                </label>
                <div className="b360-emi-input-pill b360-emi-input-pill-sm">
                  <input
                    id="emi-rate"
                    type="number"
                    min={6.5}
                    max={14}
                    step={0.05}
                    value={interestRate}
                    onChange={(e) =>
                      setInterestRate(clamp(Number(e.target.value), 6.5, 14))
                    }
                  />
                  <span>%</span>
                </div>
              </div>
              <input
                type="range"
                className="b360-emi-slider"
                min={6.5}
                max={13.0}
                step={0.05}
                value={clamp(interestRate, 6.5, 13.0)}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                aria-label="Interest Rate Slider"
              />
              <div className="b360-emi-presets">
                {BANK_PRESETS.map((bank) => (
                  <button
                    key={bank.name}
                    type="button"
                    className={`b360-emi-preset-btn ${Math.abs(interestRate - bank.rate) < 0.01 ? 'is-active' : ''}`}
                    onClick={() => setInterestRate(bank.rate)}
                  >
                    {bank.name} · {bank.rate.toFixed(2)}%
                  </button>
                ))}
              </div>
            </div>

            {/* Tenure */}
            <div className="b360-emi-field">
              <div className="b360-emi-field-head">
                <label htmlFor="emi-tenure" className="b360-emi-label">
                  Loan Tenure
                </label>
                <div className="b360-emi-input-pill b360-emi-input-pill-sm">
                  <input
                    id="emi-tenure"
                    type="number"
                    min={1}
                    max={30}
                    step={1}
                    value={tenureYears}
                    onChange={(e) =>
                      setTenureYears(clamp(Math.round(Number(e.target.value)), 1, 30))
                    }
                  />
                  <span>Yrs</span>
                </div>
              </div>
              <input
                type="range"
                className="b360-emi-slider"
                min={5}
                max={30}
                step={1}
                value={clamp(tenureYears, 5, 30)}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                aria-label="Loan Tenure Slider"
              />
              <div className="b360-emi-presets">
                {TENURE_PRESETS.map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    className={`b360-emi-preset-btn ${tenureYears === yr ? 'is-active' : ''}`}
                    onClick={() => setTenureYears(yr)}
                  >
                    {yr} Years
                  </button>
                ))}
              </div>
            </div>

            {/* Smart Prepayment Simulator */}
            <div className="b360-emi-prepay-box">
              <div className="b360-emi-prepay-head">
                <div>
                  <span className="b360-emi-prepay-badge">SMART PREPAYMENT</span>
                  <h3 className="b360-emi-prepay-title">Simulate Extra Payments</h3>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={showPrepayment}
                  className={`b360-emi-switch ${showPrepayment ? 'is-on' : ''}`}
                  onClick={() => setShowPrepayment((prev) => !prev)}
                >
                  <span className="b360-emi-switch-thumb" />
                </button>
              </div>

              {showPrepayment && (
                <div className="b360-emi-prepay-controls">
                  <div className="b360-emi-prepay-row">
                    <label htmlFor="emi-extra-month">Extra Monthly Top-Up</label>
                    <div className="b360-emi-input-pill b360-emi-input-pill-sm">
                      <span>₹</span>
                      <input
                        id="emi-extra-month"
                        type="number"
                        min={0}
                        max={500000}
                        step={2500}
                        value={extraMonthly}
                        onChange={(e) => setExtraMonthly(clamp(Number(e.target.value), 0, 500000))}
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    className="b360-emi-slider"
                    min={0}
                    max={100000}
                    step={2500}
                    value={clamp(extraMonthly, 0, 100000)}
                    onChange={(e) => setExtraMonthly(Number(e.target.value))}
                    aria-label="Extra Monthly Top-Up Slider"
                  />

                  <div className="b360-emi-prepay-row">
                    <label htmlFor="emi-annual-lump">Annual Bonus Prepayment</label>
                    <div className="b360-emi-input-pill b360-emi-input-pill-sm">
                      <span>₹</span>
                      <input
                        id="emi-annual-lump"
                        type="number"
                        min={0}
                        max={2500000}
                        step={25000}
                        value={annualLumpSum}
                        onChange={(e) => setAnnualLumpSum(clamp(Number(e.target.value), 0, 2500000))}
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    className="b360-emi-slider"
                    min={0}
                    max={1000000}
                    step={25000}
                    value={clamp(annualLumpSum, 0, 1000000)}
                    onChange={(e) => setAnnualLumpSum(Number(e.target.value))}
                    aria-label="Annual Lump Sum Prepayment Slider"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Donut Dashboard & Savings */}
          <div className="b360-emi-results-col">
            <div className="b360-emi-summary-card">
              <div className="b360-emi-donut-wrap">
                <svg viewBox="0 0 190 190" className="b360-emi-donut-svg" aria-hidden="true">
                  <circle
                    cx="95"
                    cy="95"
                    r={calc.radius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="16"
                  />
                  {/* Interest arc (Cobalt Soft) */}
                  <circle
                    cx="95"
                    cy="95"
                    r={calc.radius}
                    fill="none"
                    stroke="#93C5FD"
                    strokeWidth="16"
                    strokeDasharray={`${calc.interestArc} ${calc.circumference}`}
                    strokeDashoffset={-calc.principalArc}
                    transform="rotate(-90 95 95)"
                    className="b360-emi-donut-seg"
                  />
                  {/* Principal arc (Primary Cobalt Blue) */}
                  <circle
                    cx="95"
                    cy="95"
                    r={calc.radius}
                    fill="none"
                    stroke="#103492"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={`${calc.principalArc} ${calc.circumference}`}
                    transform="rotate(-90 95 95)"
                    className="b360-emi-donut-seg"
                  />
                </svg>
                <div className="b360-emi-donut-center">
                  <span className="b360-emi-donut-kicker">MONTHLY EMI</span>
                  <strong className="b360-emi-donut-value">{formatINR(calc.emi)}</strong>
                  <span className="b360-emi-donut-sub">for {tenureYears} yrs</span>
                </div>
              </div>

              <div className="b360-emi-legend">
                <div className="b360-emi-legend-item">
                  <span className="b360-emi-dot b360-emi-dot-principal" />
                  <span>Principal ({calc.principalPct}%)</span>
                  <strong>{formatCompactINR(calc.principal)}</strong>
                </div>
                <div className="b360-emi-legend-item">
                  <span className="b360-emi-dot b360-emi-dot-interest" />
                  <span>Total Interest ({calc.interestPct}%)</span>
                  <strong>{formatCompactINR(calc.totalInterest)}</strong>
                </div>
              </div>

              <div className="b360-emi-kpi-grid">
                <div className="b360-emi-kpi">
                  <span>Total Payable</span>
                  <strong>{formatCompactINR(calc.totalPayable)}</strong>
                </div>
                <div className="b360-emi-kpi">
                  <span>Ideal Monthly Income</span>
                  <strong>{formatINR(calc.recommendedIncome)}</strong>
                </div>
              </div>

              {showPrepayment && calc.interestSaved > 0 && (
                <div className="b360-emi-savings-banner">
                  <div>
                    <span className="b360-emi-savings-kicker">PREPAYMENT IMPACT</span>
                    <p className="b360-emi-savings-text">
                      You save <strong>{formatCompactINR(calc.interestSaved)}</strong> in interest
                      and close your loan{' '}
                      <strong>
                        {savedYears > 0 ? `${savedYears}y ` : ''}
                        {savedRemMonths}m earlier
                      </strong>
                      .
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                className="b360-btn-primary b360-emi-cta-full"
                onClick={() => onNavigate('/contact')}
              >
                <span>Check Bank Eligibility &amp; Sanction</span>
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
          </div>
        </div>

        {/* Yearly Amortization Schedule */}
        <section className="b360-emi-schedule-card" aria-label="Yearly Amortization Schedule">
          <div className="b360-emi-schedule-head">
            <div>
              <span className="b360-emi-schedule-kicker">YEAR-BY-YEAR BREAKDOWN</span>
              <h2 className="b360-emi-schedule-title">Loan Amortization Schedule</h2>
            </div>
            <span className="b360-emi-schedule-pill">
              Effective Tenure: {Math.floor(calc.monthsTaken / 12)}y {calc.monthsTaken % 12}m
            </span>
          </div>

          <div className="b360-emi-table-wrap">
            <table className="b360-emi-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Principal Paid</th>
                  <th>Interest Paid</th>
                  {showPrepayment && <th>Prepayment</th>}
                  <th>Principal / Interest Split</th>
                  <th>Closing Balance</th>
                </tr>
              </thead>
              <tbody>
                {calc.schedule.map((row) => {
                  const totalOutflow = row.principalPaid + row.extraPaid + row.interestPaid;
                  const pWidth =
                    totalOutflow > 0
                      ? Math.round(((row.principalPaid + row.extraPaid) / totalOutflow) * 100)
                      : 50;
                  return (
                    <tr key={row.year}>
                      <td className="b360-emi-yr-cell">Year {row.year}</td>
                      <td>{formatINR(row.principalPaid)}</td>
                      <td>{formatINR(row.interestPaid)}</td>
                      {showPrepayment && (
                        <td className="b360-emi-extra-cell">
                          {row.extraPaid > 0 ? formatINR(row.extraPaid) : '—'}
                        </td>
                      )}
                      <td>
                        <div className="b360-emi-split-bar" title={`${pWidth}% Principal / ${100 - pWidth}% Interest`}>
                          <div className="b360-emi-split-p" style={{ width: `${pWidth}%` }} />
                        </div>
                      </td>
                      <td className="b360-emi-bal-cell">{formatINR(row.closingBalance)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
