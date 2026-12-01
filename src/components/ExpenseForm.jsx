import { useState } from 'react';
import { nanoid } from '@reduxjs/toolkit';
import { useDispatch } from 'react-redux';
import { addExpense } from '../Redux/ExpenseReducer';
import { parseAmount } from '../money';

export default function ExpenseForm() {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  function handleSubmit(event) {
    event.preventDefault();
    const expenseName = name.trim();
    const centimes = parseAmount(amount);
    if (!expenseName || centimes === null) {
      setError('Saisissez un nom et un montant positif avec au plus deux décimales.');
      return;
    }
    dispatch(addExpense({ id: nanoid(), name: expenseName, amount: centimes }));
    setName('');
    setAmount('');
    setError('');
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input aria-label="Nom de la dépense" placeholder="Titre de dépense" type="text" value={name}
        onChange={event => setName(event.target.value)} />
      <input aria-label="Montant de la dépense (DH)" placeholder="Montant" type="number" min="0.01" step="0.01" value={amount}
        onChange={event => setAmount(event.target.value)} />
      <button type="submit">Ajouter dépense</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}
