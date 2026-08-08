import { ResumeAnalysis } from "../types/analysis";

// Never put the OpenAI key or any secret here. This file only talks to our own backend.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export class ApiRequestError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
  }
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/health`);
    return res.ok;
  } catch {
    return false;
  }
}

export async function analyzeResume(
  file: File,
  jobDescription: string
): Promise<ResumeAnalysis> {
  const formData = new FormData();
  formData.append("resume", file);
  if (jobDescription.trim()) {
    formData.append("jobDescription", jobDescription.trim());
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}/api/analyze`, {
      method: "POST",
      body: formData,
    });
  } catch {
    throw new ApiRequestError(
      "Couldn't reach the analysis server. Make sure the backend is running on " + API_BASE_URL
    );
  }

  let body: any = null;
  try {
    body = await res.json();
  } catch {
    // ignore parse failure, handled below
  }

  if (!res.ok) {
    throw new ApiRequestError(
      body?.error || "The analysis failed. Please try again.",
      res.status
    );
  }

  if (!body?.analysis) {
    throw new ApiRequestError("The server returned an unexpected response.");
  }

  return body.analysis as ResumeAnalysis;
}
