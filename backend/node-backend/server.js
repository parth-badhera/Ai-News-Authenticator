const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const analyzeRoutes = require("./routes/analyze.routes");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 REGISTER ROUTES HERE
app.use("/api/analyze", analyzeRoutes);

app.get("/", (req, res) => {
  res.json({ status: "Node API running" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
