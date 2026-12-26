// Runs on Vercel's server, so the Gemini key never reaches the browser
const MODELS = ['gemini-3.8-flash', 'gemini-3.7-flash'] // second one is a backup

export default async function handler(req, res) {
  const { question, expenses, budget } = req.body || {}
  const key = process.env.GEMINI_API_KEY

  if (!key) return res.status(500).json({ answer: 'GEMINI_API_KEY is missing in Vercel.' })
  if (!question || question.length > 300 || !Array.isArray(expenses)) {
    return res.status(400).json({ answer: 'Ask a shorter question.' })
  }

  const list = expenses.slice(0, 100).map((e) => `${e.date} | ${e.title} | ${e.category} | ₹${e.amount}`).join('\n')
  const prompt = `You are a personal finance assistant. Budget: ₹${budget}.
Expenses:
${list}
Question: ${question}
Reply in 2-3 short sentences.`

  for (const model of MODELS) {
    const reply = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
    })
    if (!reply.ok) continue

    const data = await reply.json()
    const answer = data.candidates?.[0]?.content?.parts?.[0]?.text
    if (answer) return res.status(200).json({ answer })
  }

  res.status(502).json({ answer: 'The AI is not responding. Try again later.' })
}
