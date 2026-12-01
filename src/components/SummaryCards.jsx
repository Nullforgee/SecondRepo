import { useSelector } from 'react-redux';
import { formatAmount } from '../money';

export default function SummaryCards() {
  const budget = useSelector(state => state.budget.budget);
  const expenses = useSelector(state => state.expense.expenses);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = budget - total;

  return (
    <section className="summary" aria-label="Synthèse du budget" aria-live="polite">
      <article className="summary-card budget-card">
        <h2>💰 Budget total</h2>
        <p>{formatAmount(budget)}</p>
      </article>
      <article className="summary-card expenses-card">
        <h2>💸 Dépenses totales</h2>
        <p>{formatAmount(total)}</p>
      </article>
      <article className={`summary-card ${balance < 0 ? 'balance-negative' : 'balance-positive'}`}>
        <h2>⚖️ Écart (Budget - Dépenses)</h2>
        <p>{formatAmount(balance)}</p>
      </article>
    </section>
  );
}
