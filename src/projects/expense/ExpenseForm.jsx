import { useState, useRef } from 'react';
import { CATEGORIES, parseSmartInput, detectCategory } from './helpers';

function ExpenseForm({ onAddExpense }) {
  const [aiMode, setAiMode] = useState(true);
  const [smartText, setSmartText] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const inputRef = useRef();

  const handleSmartSubmit = (e) => {
    e.preventDefault();
    const parsed = parseSmartInput(smartText);
    if (!parsed) return alert('Include an amount, e.g. "Chai 40" or "Internet 500"');
    onAddExpense(parsed);
    setSmartText('');
    inputRef.current?.focus();
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return alert('Please fill title and amount!');
    onAddExpense({
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount),
      category,
      date,
    });
    setTitle('');
    setAmount('');
    inputRef.current?.focus();
  };

  return (
    <div className="form-card panel">
      <div className="mode-toggle">
        <button type="button" className={aiMode ? 'active' : ''} onClick={() => setAiMode(true)}>
          AI Quick Add
        </button>
        <button type="button" className={!aiMode ? 'active' : ''} onClick={() => setAiMode(false)}>
          Manual Entry
        </button>
      </div>

      {aiMode ? (
        <form className="smart-form" onSubmit={handleSmartSubmit}>
          <input
            ref={inputRef}
            type="text"
            placeholder='Try "Train ticket 250 yesterday" or "Swiggy 420"...'
            value={smartText}
            onChange={(e) => setSmartText(e.target.value)}
          />
          <button type="submit" className="btn-primary">Parse & Add</button>
        </form>
      ) : (
        <form className="manual-form" onSubmit={handleManualSubmit}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Expense title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setCategory(detectCategory(e.target.value));
            }}
          />
          <input
            type="number"
            step="0.01"
            placeholder="Amount ₹"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <button type="submit" className="btn-primary">Add</button>
        </form>
      )}
    </div>
  );
}

export default ExpenseForm;