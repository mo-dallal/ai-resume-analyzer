import { NextFunction, Request, Response } from "express";
import { extractResumeText } from "../services/resumeParser";
import { analyzeResumeWithAi } from "../services/aiService";
import { ApiError } from "../middleware/errorHandler";
import { MAX_JOB_DESCRIPTION_CHARS, MAX_RESUME_CHARS } from "../middleware/upload";

export async function analyzeResume(req: Request, res: Response, next: NextFunction) {
  try {
    const file = req.file;
    if (!file) {
      throw new ApiError(400, "Please upload a resume file (PDF, DOCX, or TXT).");
    }
    if (file.size === 0) {
      throw new ApiError(400, "The uploaded file is empty.");
    }

    let jobDescription = typeof req.body?.jobDescription === "string" ? req.body.jobDescription : "";
    if (jobDescription.length > MAX_JOB_DESCRIPTION_CHARS) {
      jobDescription = jobDescription.slice(0, MAX_JOB_DESCRIPTION_CHARS);
    }

    const resumeText = await extractResumeText(file.buffer, file.mimetype);

    const truncatedResumeText =
      resumeText.length > MAX_RESUME_CHARS ? resumeText.slice(0, MAX_RESUME_CHARS) : resumeText;

    const analysis = await analyzeResumeWithAi(truncatedResumeText, jobDescription);

    // Never log resume content or API keys.
    res.status(200).json({ analysis });
  } catch (err) {
    next(err);
  }
}
