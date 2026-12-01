import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addBudget } from '../Redux/BudgetReducer';
import { parseAmount } from '../money';

export default function BudgetForm() {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  function handleSubmit(event) {
    event.preventDefault();
    const centimes = parseAmount(amount);
    if (centimes === null) {
      setError('Saisissez un montant positif avec au plus deux décimales.');
      return;
    }
    dispatch(addBudget(centimes));
    setAmount('');
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input aria-label="Montant du budget (DH)" placeholder="Donner votre budget" type="number" min="0.01" step="0.01" value={amount}
        onChange={event => setAmount(event.target.value)} />
      <button type="submit">Ajouter budget</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
