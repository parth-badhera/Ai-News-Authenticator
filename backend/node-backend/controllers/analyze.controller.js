import { sendToAI } from "../services/ai.service.js";

export const analyzeNews = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text required" });
  }

  try {
    const result = await sendToAI(text);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "AI service error" });
  }
};
