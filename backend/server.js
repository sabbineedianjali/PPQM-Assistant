const analyzeRoutes = require("./routes/analyzeRoutes");
const issueRoutes = require("./routes/issueRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const express = require("express");
const cors = require("cors");
const millRoutes = require("./routes/millRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/mills", millRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/analyze", analyzeRoutes);
app.get("/", (req, res) => {
  res.json({
    status: "success",
    message: "🚀 PPQM Backend Running Successfully",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});