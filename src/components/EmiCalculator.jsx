import { useState, useMemo } from 'react';
import { Calculator } from 'lucide-react';
import { formatPriceINR } from '../utils/format.js';

export default function EmiCalculator({ price }) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenureYears, setTenureYears] = useState(20);

  const calc = useMemo(() => {
    const downPayment = Math.round((price * downPaymentPct) / 100);
    const principal = Math.max(0, price - downPayment);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;

    if (principal <= 0 || months <= 0) {
      return { emi: 0, principal, downPayment, totalInterest: 0 };
    }

    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - principal);

    return {
      emi: Math.round(emi),
      principal,
      downPayment,
      totalInterest: Math.round(totalInterest),
    };
  }, [price, downPaymentPct, interestRate, tenureYears]);

  return (
    <div className="emi-card">
      <div className="emi-card__head">
        <Calculator size={17} aria-hidden="true" color="#b46532" />
        <h2 style={{ fontSize: '1.3rem' }}>Estimated Home Loan EMI</h2>
      </div>

      <div className="emi-card__result">
        <div>
          <span className="detail-spec__label">Monthly EMI</span>
          <strong className="emi-card__amount tabular">
            ₹{calc.emi.toLocaleString('en-IN')}/mo
          </strong>
        </div>
        <div className="emi-card__meta tabular">
          <span>Loan: {formatPriceINR(calc.principal)}</span>
          <span>Down: {formatPriceINR(calc.downPayment)}</span>
        </div>
      </div>

      <div className="emi-controls">
        <label className="emi-slider">
          <span>
            Down Payment <strong>{downPaymentPct}%</strong>
          </span>
          <input
            type="range"
            min="10"
            max="60"
            step="5"
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
          />
        </label>

        <label className="emi-slider">
          <span>
            Interest Rate <strong>{interestRate.toFixed(2)}%</strong>
          </span>
          <input
            type="range"
            min="7"
            max="12"
            step="0.25"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
          />
        </label>

        <label className="emi-slider">
          <span>
            Tenure <strong>{tenureYears} yrs</strong>
          </span>
          <input
            type="range"
            min="5"
            max="30"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}
