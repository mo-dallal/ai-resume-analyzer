import mammoth from "mammoth";

// pdf-parse ships a debug entry point at its package root that tries to read a
// test file when required directly in some setups; importing the lib file avoids that.
// eslint-disable-next-line @typescript-eslint/no-var-requires
const pdfParse = require("pdf-parse/lib/pdf-parse.js");

export class ResumeParseError extends Error {}

export type SupportedMime =
  | "application/pdf"
  | "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  | "text/plain";

export const SUPPORTED_MIME_TYPES: SupportedMime[] = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
];

export async function extractResumeText(
  buffer: Buffer,
  mimeType: string
): Promise<string> {
  let rawText = "";

  try {
    if (mimeType === "application/pdf") {
      const result = await pdfParse(buffer);
      rawText = result.text ?? "";
    } else if (
      mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer });
      rawText = result.value ?? "";
    } else if (mimeType === "text/plain") {
      rawText = buffer.toString("utf-8");
    } else {
      throw new ResumeParseError(`Unsupported file type: ${mimeType}`);
    }
  } catch (err) {
    if (err instanceof ResumeParseError) throw err;
    throw new ResumeParseError(
      "Could not read this file. It may be corrupted, password-protected, or scanned as an image."
    );
  }

  const cleaned = normalizeText(rawText);

  if (cleaned.length < 50) {
    throw new ResumeParseError(
      "We couldn't find enough readable text in this file. If it's a scanned image, try uploading a text-based PDF or DOCX instead."
    );
  }

  return cleaned;
}

function normalizeText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
