import { ErrorRequestHandler, NextFunction, Request, Response } from "express";
import multer from "multer";
import { MAX_FILE_SIZE_BYTES } from "./upload";
import { ResumeParseError } from "../services/resumeParser";
import { AiServiceError } from "../services/aiService";

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function notFoundHandler(req: Request, res: Response, _next: NextFunction) {
  res.status(404).json({ error: "Not found", path: req.originalUrl });
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // Never leak stack traces, internal messages, or API keys to the client.
  if (process.env.NODE_ENV !== "production") {
    console.error(err);
  } else {
    console.error(err?.message || "Unknown error");
  }

  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      res.status(413).json({
        error: `File is too large. Maximum size is ${MAX_FILE_SIZE_BYTES / (1024 * 1024)}MB.`,
      });
      return;
    }
    res.status(400).json({ error: "There was a problem with the uploaded file." });
    return;
  }

  if (err instanceof Error && err.message === "UNSUPPORTED_FILE_TYPE") {
    res.status(400).json({
      error: "Unsupported file type. Please upload a PDF, DOCX, or TXT file.",
    });
    return;
  }

  if (err instanceof ResumeParseError) {
    res.status(422).json({ error: err.message });
    return;
  }

  if (err instanceof AiServiceError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: "Something went wrong on our end. Please try again." });
};
