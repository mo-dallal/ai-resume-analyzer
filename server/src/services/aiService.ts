import OpenAI from "openai";
import { buildSystemPrompt, buildUserPrompt } from "../utils/prompt";
import { resumeAnalysisSchema, ValidatedResumeAnalysis } from "../utils/analysisSchema";

export class AiServiceError extends Error {
  constructor(message: string, public statusCode = 502) {
    super(message);
  }
}

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (!client) {
    client = new OpenAI({
      baseURL: process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434/v1",
      apiKey: "ollama",
      timeout: 120_000,
    });
  }

  return client;
}

function extractJson(raw: string): unknown {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const candidate = fenced ? fenced[1] : raw;
  return JSON.parse(candidate.trim());
}

async function callModel(resumeText: string, jobDescription?: string) {
  const ollama = getClient();
  const model = process.env.OLLAMA_MODEL || "qwen2.5:7b";

  const response = await ollama.chat.completions.create({
    model,
    temperature: 0.3,
    max_tokens: 4000,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: buildSystemPrompt() },
      { role: "user", content: buildUserPrompt(resumeText, jobDescription) },
    ],
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new AiServiceError("The local AI returned an empty response. Please try again.");
  }

  return content;
}

export async function analyzeResumeWithAi(
  resumeText: string,
  jobDescription?: string
): Promise<ValidatedResumeAnalysis> {
  let lastError: unknown;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const raw = await callModel(resumeText, jobDescription);
      const parsed = extractJson(raw);
      const validated = resumeAnalysisSchema.safeParse(parsed);

      if (!validated.success) {
        lastError = validated.error;
        continue;
      }

      return validated.data;
    } catch (err) {
      lastError = err;

      if (err instanceof AiServiceError) {
        throw err;
      }

      const apiErr = err as { status?: number };

      if (apiErr?.status === 404) {
        throw new AiServiceError(
          "Ollama could not find the selected model. Run: ollama pull qwen2.5:7b",
          500
        );
      }
    }
  }

  console.error("AI analysis failed after retry:", lastError);
  throw new AiServiceError(
    "The local AI could not produce a valid analysis. Please try again."
  );
}