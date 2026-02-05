import axios from "axios";

export const sendToAI = async (text) => {
  const response = await axios.post(
    "http://localhost:8001/analyze",
    { text }
  );
  return response.data;
};
