const { sendToAI } = require("../services/ai.service");

const analyzeNews = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text is required" });
  }

  try {
    const result = await sendToAI(text);
    res.json(result);
  } catch (err) {
    console.error("AI error:", err.message);
    res.status(500).json({ error: "AI service error" });
  }
};

module.exports = { analyzeNews };
