import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

test('updates totals and balance colors when adding and removing expenses', () => {
  render(<App />);
  const budget = screen.getByRole('heading', { name: /budget total/i }).parentElement;
  const total = screen.getByRole('heading', { name: /dépenses totales/i }).parentElement;
  const balance = screen.getByRole('heading', { name: /écart/i }).parentElement;
  const change = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
  const click = name => fireEvent.click(screen.getByRole('button', { name }));
  const addExpense = (name, amount) => {
    change('Nom de la dépense', name);
    change('Montant de la dépense (DH)', amount);
    click('Ajouter dépense');
  };
  const expectZeroBalance = () => {
    expect(within(balance).getByText('0 DH')).toBeInTheDocument();
    expect(balance).toHaveClass('balance-positive');
  };

  change('Montant du budget (DH)', '1000');
  click('Ajouter budget');
  change('Montant du budget (DH)', '50');
  click('Ajouter budget');
  expect(budget).toHaveTextContent('1050 DH');

  addExpense('Loyer', '1050');
  expect(total).toHaveTextContent('1050 DH');
  expectZeroBalance();

  addExpense('Transport', '30');
  expect(total).toHaveTextContent('1080 DH');
  expect(balance).toHaveTextContent('-30 DH');
  expect(balance).toHaveClass('balance-negative');

  const transport = screen.getByRole('row', { name: /transport/i });
  fireEvent.click(within(transport).getByRole('button', { name: 'Supprimer' }));
  expect(transport).not.toBeInTheDocument();
  expect(screen.getByRole('row', { name: /loyer/i })).toBeInTheDocument();
  expect(total).toHaveTextContent('1050 DH');
  expectZeroBalance();

  addExpense('   ', '1');
  addExpense('Café', '0');
  addExpense('Café', '1.234');
  expect(screen.getAllByRole('row')).toHaveLength(2);
  addExpense('Café', '1.25');
  expect(screen.getByRole('row', { name: /café.*1,25 DH/i })).toBeInTheDocument();
  expect(balance).toHaveTextContent('-1,25 DH');
});
