import { Provider } from 'react-redux';
import store from './Redux/Store';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import BudgetForm from './components/BudgetForm';
import ExpenseForm from './components/ExpenseForm';
import ExpenseTable from './components/ExpenseTable';
import './App.css';

export default function App() {
  return (
    <Provider store={store}>
      <main className="tp8">
        <Header />
        <SummaryCards />
        <div className="tp8-content">
          <div className="tp8-forms">
            <BudgetForm />
            <ExpenseForm />
          </div>
          <ExpenseTable />
        </div>
      </main>
    </Provider>
  );
}
