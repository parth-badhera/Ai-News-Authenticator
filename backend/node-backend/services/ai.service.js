const axios = require("axios");

const sendToAI = async (text) => {
  const response = await axios.post(
    "http://localhost:8001/analyze",
    { text }
  );
  return response.data;
};

module.exports = { sendToAI };
