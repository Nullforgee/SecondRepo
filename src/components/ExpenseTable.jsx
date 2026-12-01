import { useDispatch, useSelector } from 'react-redux';
import { removeExpense } from '../Redux/ExpenseReducer';
import { formatAmount } from '../money';

export default function ExpenseTable() {
  const expenses = useSelector(state => state.expense.expenses);
  const dispatch = useDispatch();

  return (
    <section className="expense-table" aria-label="Liste des dépenses">
      <table>
        <thead>
          <tr><th scope="col">Titre</th><th scope="col">Montant</th><th scope="col">Supprimer</th></tr>
        </thead>
        <tbody>
          {expenses.map(expense => (
            <tr key={expense.id}>
              <td>{expense.name}</td>
              <td>{formatAmount(expense.amount)}</td>
              <td><button type="button" onClick={() => dispatch(removeExpense(expense.id))}>
                Supprimer
              </button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
