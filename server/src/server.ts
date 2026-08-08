import "dotenv/config";
import express from "express";
import cors from "cors";
import healthRouter from "./routes/health";
import analyzeRouter from "./routes/analyze";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    methods: ["GET", "POST"],
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/api/health", healthRouter);
app.use("/api/analyze", analyzeRouter);

app.use(notFoundHandler);
app.use(errorHandler);

if (!process.env.OPENAI_API_KEY) {
  console.warn(
    "\n[WARNING] OPENAI_API_KEY is not set. /api/analyze will fail until you add it to server/.env.\n"
  );
}

app.listen(PORT, () => {
  console.log(`AI Resume Analyzer API listening on http://localhost:${PORT}`);
});

export default app;
