import ExpenseItem from './ExpenseItem';

function ExpenseList({ expenses, onDelete, onUpdate }) {
  if (expenses.length === 0) {
    return (
      <div className="empty-state glass-subtle">
        <p>No matching expenses found.</p>
        <span>Use the AI bar above to add one in seconds.</span>
      </div>
    );
  }

  return (
    <div className="expense-list">
      {expenses.map((item) => (
        <ExpenseItem key={item.id} item={item} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  );
}

export default ExpenseList;