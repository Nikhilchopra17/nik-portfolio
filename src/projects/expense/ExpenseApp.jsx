import { useState, useEffect } from 'react';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import AskAI from './AskAI';
import { CATEGORIES, getCategoryColor, generateInsights, detectCategory, totalByCategory } from './helpers';
import './expense.css';

const SEED_DATA = [
  { id: 1, title: 'Internet Charges', amount: 500, category: 'Bills', date: '2026-12-23' },
  { id: 2, title: 'Train Ticket', amount: 250, category: 'Travel', date: '2026-12-23' },
];

function ExpenseApp() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses');
    if (!saved) return SEED_DATA;
    return JSON.parse(saved).map((e) => ({
      ...e,
      category: e.category || detectCategory(e.title),
      date: e.date || new Date().toISOString().split('T')[0],
    }));
  });

  const [budget, setBudget] = useState(() => Number(localStorage.getItem('expense_budget')) || 10000);
  const [search, setSearch] = useState('');
  const [activeCat, setActiveCat] = useState('All');

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('expense_budget', String(budget));
  }, [budget]);

  const addExpense = (expense) => setExpenses((prev) => [expense, ...prev]);
  const deleteExpense = (id) => setExpenses((prev) => prev.filter((item) => item.id !== id));
  const updateExpense = (updated) =>
    setExpenses((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));

  const filtered = expenses.filter((e) => {
    const matchesCat = activeCat === 'All' || e.category === activeCat;
    const matchesText = e.title.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesText;
  });

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  const pct = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;
  const insights = generateInsights(expenses, budget);

  const catTotals = totalByCategory(expenses);

  const exportCSV = () => {
    const rows = [['Date', 'Title', 'Category', 'Amount (INR)'], ...expenses.map((e) => [e.date, e.title, e.category, e.amount])];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = 'expenses.csv';
    a.click();
  };

  return (
    <div className="expense-app dashboard">
      <div className="bg-glow glow-1" />
      <div className="bg-glow glow-2" />

      <header className="top-bar">
        <div>
          <h1>ExpensePulse</h1>
          <p className="subtitle">AI-assisted dark workspace</p>
        </div>
        <button className="btn-ghost" onClick={exportCSV}>Export CSV</button>
      </header>

      <section className="stats-grid">
        <div className="stat-card panel">
          <span className="label">Total Spent</span>
          <h2 className="big-num">₹{total.toFixed(2)}</h2>
          <div className="budget-row">
            <span>Budget: ₹</span>
            <input
              className="budget-input"
              type="number"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
            />
          </div>
          <div className="progress-track">
            <div className={`progress-fill ${total > budget ? 'over' : ''}`} style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div className="stat-card panel">
          <span className="label">AI Spending Insights</span>
          <div className="insights-list">
            {insights.map((tip, i) => (
              <p key={i} className="insight-pill">{tip}</p>
            ))}
          </div>
        </div>
        <AskAI expenses={expenses} budget={budget} />
      </section>

      {catTotals.length > 0 && (
        <section className="breakdown panel">
          <div className="stack-bar">
            {catTotals.map(([cat, amt]) => (
              <div
                key={cat}
                title={`${cat}: ₹${amt}`}
                style={{ width: `${(amt / total) * 100}%`, background: getCategoryColor(cat) }}
              />
            ))}
          </div>
          <div className="legend">
            {catTotals.map(([cat, amt]) => (
              <span key={cat}>
                <i style={{ background: getCategoryColor(cat) }} />
                {cat} ₹{amt.toFixed(0)}
              </span>
            ))}
          </div>
        </section>
      )}

      <ExpenseForm onAddExpense={addExpense} />

      <section className="controls">
        <input
          className="search-input"
          type="text"
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="filter-pills">
          {['All', ...CATEGORIES.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              className={activeCat === cat ? 'pill active' : 'pill'}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <ExpenseList expenses={filtered} onDelete={deleteExpense} onUpdate={updateExpense} />
    </div>
  );
}

export default ExpenseApp;
