import { Router } from "express";
import rateLimit from "express-rate-limit";
import { uploadResume } from "../middleware/upload";
import { analyzeResume } from "../controllers/analyzeController";

const router = Router();

// Basic protection against accidental request storms / abuse driving up API costs.
const analyzeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many analysis requests. Please wait a few minutes and try again." },
});

router.post("/", analyzeLimiter, uploadResume, analyzeResume);

export default router;
