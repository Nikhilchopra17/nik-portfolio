// Categories, text parsing and the spending tips
const CATEGORY_RULES = [
  { name: 'Food', color: '#f59e0b', keys: ['swiggy', 'zomato', 'food', 'dinner', 'lunch', 'chai', 'coffee', 'cafe', 'blinkit', 'grocery', 'pizza'] },
  { name: 'Travel', color: '#06b6d4', keys: ['train', 'uber', 'ola', 'rapido', 'bus', 'flight', 'petrol', 'fuel', 'ticket', 'metro', 'cab'] },
  { name: 'Bills', color: '#8b5cf6', keys: ['internet', 'wifi', 'recharge', 'bill', 'electricity', 'rent', 'mobile', 'broadband', 'gas'] },
  { name: 'Shopping', color: '#ec4899', keys: ['amazon', 'flipkart', 'myntra', 'shoes', 'clothes', 'shirt', 'phone', 'buy', 'mall'] },
  { name: 'Fun', color: '#10b981', keys: ['movie', 'steam', 'game', 'netflix', 'spotify', 'concert', 'party', 'pub'] },
];

export const CATEGORIES = [
  ...CATEGORY_RULES.map(c => ({ name: c.name, color: c.color })),
  { name: 'Other', color: '#94a3b8' },
];

export function getCategoryColor(name) {
  const found = CATEGORIES.find(c => c.name === name);
  return found ? found.color : '#94a3b8';
}

export function detectCategory(text) {
  const lower = text.toLowerCase();
  for (let i = 0; i < CATEGORY_RULES.length; i++) {
    if (CATEGORY_RULES[i].keys.some(k => lower.includes(k))) {
      return CATEGORY_RULES[i].name;
    }
  }
  return 'Other';
}

export function parseSmartInput(input) {
  const match = input.match(/(?:₹|rs\.?\s*)?(\d+(?:\.\d{1,2})?)/i);
  if (!match) return null;

  const amount = parseFloat(match[1]);
  let title = input.replace(match[0], '').replace(/\s+/g, ' ').trim();
  const isYesterday = /\byesterday\b/i.test(title);
  title = title.replace(/\b(yesterday|today|spent|on|for|paid|at|rs)\b/gi, '').replace(/\s+/g, ' ').trim();

  if (!title) title = 'Quick Expense';
  title = title.charAt(0).toUpperCase() + title.slice(1);

  const dateObj = new Date();
  if (isYesterday) dateObj.setDate(dateObj.getDate() - 1);

  return {
    id: Date.now(),
    title,
    amount,
    category: detectCategory(title),
    date: dateObj.toISOString().split('T')[0],
  };
}

export function generateInsights(expenses, budget) {
  if (!expenses.length) return ['Add an expense or try typing "Swiggy 350" in the AI bar above.'];

  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const byCat = {};
  for (let i = 0; i < expenses.length; i++) {
    const e = expenses[i];
    byCat[e.category] = (byCat[e.category] || 0) + e.amount;
  }

  const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  const pct = Math.round((top[1] / total) * 100);
  const tips = [`Top spend: ${top[0]} accounts for ${pct}% (₹${top[1].toFixed(0)}) of your total.`];

  if (budget > 0) {
    const used = (total / budget) * 100;
    if (used >= 100) tips.push(`Budget alert: You've exceeded your ₹${budget} limit by ₹${(total - budget).toFixed(0)}.`);
    else if (used >= 80) tips.push(`Heads up: You've used ${Math.round(used)}% of your ₹${budget} monthly budget.`);
    else tips.push(`Healthy pace: ₹${(budget - total).toFixed(0)} remaining in your monthly budget.`);
  }
  return tips;
}

// Adds up the money spent in each category, biggest first
export function totalByCategory(expenses) {
  const totals = {};
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  return Object.entries(totals).sort((a, b) => b[1] - a[1]);
}
