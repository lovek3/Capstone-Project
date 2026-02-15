async function todayQuote(req, res) {
  const url = process.env.QUOTE_API_URL || "https://zenquotes.io/api/today";

  try {
    // node-fetch v3 is ESM; dynamic import for commonjs
    const fetch = (await import("node-fetch")).default;
    const r = await fetch(url, { timeout: 8000 });
    if (!r.ok) return res.status(502).json({ error: "Quote provider error" });

    const data = await r.json();
    // zenquotes: [{ q: "...", a: "Author" }]
    if (Array.isArray(data) && data[0]?.q) {
      return res.json({ text: data[0].q, author: data[0].a || "" });
    }
    return res.json({ text: "Keep going. Small steps count.", author: "" });
  } catch (e) {
    return res.json({ text: "Keep going. Small steps count.", author: "" });
  }
}

module.exports = { todayQuote };
