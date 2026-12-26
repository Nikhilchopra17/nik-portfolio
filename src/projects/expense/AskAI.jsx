import { useState } from 'react';

function AskAI({ expenses, budget }) {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, expenses, budget }),
      });
      const data = await res.json();
      setAnswer(data.answer);
    } catch {
      setAnswer('AI works only on the deployed site.');
    }
    setLoading(false);
  };

  return (
    <div>
      <form className="ask-ai-form" onSubmit={ask}>
        <input
          placeholder="Ask AI: Where am I overspending?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <button className="btn-ghost" disabled={loading}>{loading ? '...' : 'Ask'}</button>
      </form>
      {answer && <p className="ai-reply">{answer}</p>}
    </div>
  );
}

export default AskAI;
