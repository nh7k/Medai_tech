import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import modelRoutes from "./routes/modelRoutes.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api", modelRoutes);

app.get("/", (req, res) => {
  res.send("✅ MedAI Backend Server Running...");
});

app.listen(PORT, () => {
  console.log(`🚀 Server started on http://localhost:${PORT}`);
});
