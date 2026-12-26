import { useState } from 'react';
import { getCategoryColor } from './helpers';

function ExpenseItem({ item, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(item.title);
  const [draftAmount, setDraftAmount] = useState(item.amount);
  const color = getCategoryColor(item.category);

  const saveEdit = () => {
    if (!draftTitle.trim() || !draftAmount) return;
    onUpdate({ ...item, title: draftTitle.trim(), amount: parseFloat(draftAmount) });
    setEditing(false);
  };

  return (
    <div className="expense-item glass-subtle">
      <div className="item-left">
        <span className="cat-dot" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
        {editing ? (
          <div className="inline-edit">
            <input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} />
            <input type="number" value={draftAmount} onChange={(e) => setDraftAmount(e.target.value)} />
          </div>
        ) : (
          <div>
            <div className="item-title">{item.title}</div>
            <div className="item-meta">
              <span className="cat-badge" style={{ color, borderColor: `${color}55` }}>{item.category}</span>
              <span>{item.date}</span>
            </div>
          </div>
        )}
      </div>

      <div className="item-right">
        {editing ? (
          <>
            <button className="icon-btn save" onClick={saveEdit}>Save</button>
            <button className="icon-btn" onClick={() => setEditing(false)}>Cancel</button>
          </>
        ) : (
          <>
            <span className="item-amount">₹{item.amount.toFixed(2)}</span>
            <button className="icon-btn" onClick={() => setEditing(true)} title="Edit">Edit</button>
            <button className="icon-btn delete" onClick={() => onDelete(item.id)} title="Delete">✕</button>
          </>
        )}
      </div>
    </div>
  );
}

export default ExpenseItem;