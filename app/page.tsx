"use client";

import { useMemo, useState } from "react";

// ---------- Types ----------
type ScheduleRow = {
  month: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
};

// ---------- Helpers ----------
function formatINR(value: number): string {
  if (!isFinite(value)) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function calculateEMI(principal: number, annualRate: number, months: number) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    return { emi, totalPayment: emi * months, totalInterest: 0 };
  }

  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return { emi, totalPayment, totalInterest };
}

function buildSchedule(
  principal: number,
  annualRate: number,
  months: number,
  emi: number
): ScheduleRow[] {
  const monthlyRate = annualRate / 12 / 100;
  let balance = principal;
  const rows: ScheduleRow[] = [];

  for (let m = 1; m <= months; m++) {
    const interestPaid = balance * monthlyRate;
    let principalPaid = emi - interestPaid;
    if (m === months) {
      principalPaid = balance;
    }
    balance = Math.max(balance - principalPaid, 0);
    rows.push({ month: m, principalPaid, interestPaid, balance });
  }

  return rows;
}

// ---------- Component ----------
export default function Page() {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const [showSchedule, setShowSchedule] = useState(false);

  const months = years * 12;

  const { emi, totalPayment, totalInterest } = useMemo(
    () => calculateEMI(amount, rate, months),
    [amount, rate, months]
  );

  const schedule = useMemo(
    () => buildSchedule(amount, rate, months, emi),
    [amount, rate, months, emi]
  );

  const yearlySchedule = useMemo(() => {
    const out: { year: number; principal: number; interest: number; balance: number }[] = [];
    for (let y = 0; y < years; y++) {
      const chunk = schedule.slice(y * 12, y * 12 + 12);
      const principal = chunk.reduce((s, r) => s + r.principalPaid, 0);
      const interest = chunk.reduce((s, r) => s + r.interestPaid, 0);
      const balance = chunk[chunk.length - 1]?.balance ?? 0;
      out.push({ year: y + 1, principal, interest, balance });
    }
    return out;
  }, [schedule, years]);

  const principalShare = totalPayment > 0 ? (amount / totalPayment) * 100 : 0;
  const interestShare = 100 - principalShare;

  return (
    <main className="min-h-screen bg-ink bg-dot-texture bg-dots">
      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 pt-10 pb-6 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="font-mono text-xs tracking-[0.25em] text-ledger uppercase">
            Passbook · No. 0001
          </p>
          <h1 className="font-display italic text-3xl sm:text-4xl mt-1">
            EMI / Loan Calculator
          </h1>
          <p className="text-slate text-sm mt-2 max-w-md">
            Enter your loan amount, rate, and tenure to see the exact monthly
            number — and the full repayment ledger behind it.
          </p>
        </div>
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs uppercase tracking-wider border border-ledger text-ledger px-4 py-2 rounded-sm hover:bg-ledger hover:text-ink transition-colors whitespace-nowrap"
        >
          Built for Digital Heroes
        </a>
      </header>

      {/* Main panel */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 rounded-md overflow-hidden border border-white/10">
          {/* Inputs */}
          <div className="bg-panel p-8 space-y-8">
            <Field
              label="Loan amount"
              valueDisplay={formatINR(amount)}
              min={50000}
              max={20000000}
              step={50000}
              value={amount}
              onChange={setAmount}
            />
            <Field
              label="Interest rate (annual)"
              valueDisplay={`${rate.toFixed(2)}%`}
              min={1}
              max={20}
              step={0.05}
              value={rate}
              onChange={setRate}
            />
            <Field
              label="Tenure"
              valueDisplay={`${years} ${years === 1 ? "year" : "years"}`}
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={setYears}
            />

            <div className="pt-4 border-t border-white/10">
              <p className="font-mono text-[11px] text-slate uppercase tracking-widest mb-2">
                Split of total payment
              </p>
              <div className="flex h-2 rounded-full overflow-hidden">
                <div
                  className="bg-ledger"
                  style={{ width: `${principalShare}%` }}
                  title={`Principal ${principalShare.toFixed(1)}%`}
                />
                <div
                  className="bg-coral"
                  style={{ width: `${interestShare}%` }}
                  title={`Interest ${interestShare.toFixed(1)}%`}
                />
              </div>
              <div className="flex justify-between text-xs text-slate mt-2 font-mono">
                <span>Principal {principalShare.toFixed(0)}%</span>
                <span>Interest {interestShare.toFixed(0)}%</span>
              </div>
            </div>
          </div>

          {/* Output: passbook stub */}
          <div className="perforation bg-ink p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] text-slate uppercase tracking-widest">
                Your monthly EMI
              </p>
              <p className="font-mono text-4xl sm:text-5xl text-ledger mt-2 leading-none">
                {formatINR(emi)}
              </p>
              <p className="text-slate text-sm mt-2">
                for {months} months ({years}{" "}
                {years === 1 ? "year" : "years"})
              </p>
            </div>

            <dl className="mt-8 space-y-3 font-mono text-sm">
              <Row label="Principal" value={formatINR(amount)} />
              <Row label="Total interest" value={formatINR(totalInterest)} />
              <Row
                label="Total payment"
                value={formatINR(totalPayment)}
                emphasis
              />
            </dl>

            <button
              onClick={() => setShowSchedule((s) => !s)}
              className="mt-8 text-left font-mono text-xs uppercase tracking-widest text-mint hover:text-paper transition-colors"
            >
              {showSchedule ? "Hide" : "View"} repayment schedule →
            </button>
          </div>
        </div>

        {/* Schedule */}
        {showSchedule && (
          <div className="mt-6 border border-white/10 rounded-md overflow-hidden">
            <table className="w-full text-sm font-mono">
              <thead className="bg-panel text-slate text-xs uppercase tracking-wider">
                <tr>
                  <th className="text-left px-4 py-3">Year</th>
                  <th className="text-right px-4 py-3">Principal paid</th>
                  <th className="text-right px-4 py-3">Interest paid</th>
                  <th className="text-right px-4 py-3">Balance remaining</th>
                </tr>
              </thead>
              <tbody>
                {yearlySchedule.map((row) => (
                  <tr key={row.year} className="border-t border-white/5">
                    <td className="px-4 py-3 text-paper">{row.year}</td>
                    <td className="px-4 py-3 text-right text-ledger">
                      {formatINR(row.principal)}
                    </td>
                    <td className="px-4 py-3 text-right text-coral">
                      {formatINR(row.interest)}
                    </td>
                    <td className="px-4 py-3 text-right text-slate">
                      {formatINR(row.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Footer / contact */}
      <footer className="max-w-5xl mx-auto px-6 pb-12 pt-6 border-t border-white/10">
        <p className="text-sm text-slate">
          Built by{" "}
          <span className="text-paper font-medium">Vanshika Mahajan</span> ·{" "}
          <a
            href="mailto:vanshikamahajan141@gmail.com"
            className="text-mint hover:text-paper transition-colors"
          >
            vanshikamahajan141@gmail.com
          </a>
        </p>
        <p className="text-xs text-slate mt-2 max-w-md">
          I built this because I worked out my own home loan EMI by hand
          before applying, and wanted a quick, free tool that shows the full
          repayment picture, not just a single number.
        </p>
      </footer>
    </main>
  );
}

// ---------- Subcomponents ----------
function Field({
  label,
  valueDisplay,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  valueDisplay: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label className="font-mono text-[11px] text-slate uppercase tracking-widest">
          {label}
        </label>
        <span className="font-mono text-sm text-paper">{valueDisplay}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full"
        aria-label={label}
      />
    </div>
  );
}

function Row({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <dt className="text-slate">{label}</dt>
      <dd className={emphasis ? "text-paper font-semibold" : "text-paper"}>
        {value}
      </dd>
    </div>
  );
}
