import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowRight } from "lucide-react";
import FileDropzone from "../components/FileDropzone";
import AnalyzingStages from "../components/AnalyzingStages";
import Section from "../components/Section";
import { analyzeResume, ApiRequestError } from "../services/api";
import { useAnalysisStore } from "../hooks/useAnalysisStore";

const MAX_JOB_DESCRIPTION_CHARS = 8000;

export default function Analyze() {
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const navigate = useNavigate();
  const { setResult } = useAnalysisStore();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!file || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const analysis = await analyzeResume(file, jobDescription);
      setResult(analysis, file.name, file.size, jobDescription.trim().length > 0);
      navigate("/results");
    } catch (err) {
      const message =
        err instanceof ApiRequestError ? err.message : "Something went wrong. Please try again.";
      setSubmitError(message);
      setIsSubmitting(false);
    }
  };

  if (isSubmitting) {
    return (
      <Section className="flex min-h-[60vh] items-center justify-center">
        <AnalyzingStages />
      </Section>
    );
  }

  return (
    <Section className="max-w-2xl">
      <span className="eyebrow">Step 1 of 1</span>
      <h1 className="mt-3 text-3xl font-semibold text-ink">Upload your resume</h1>
      <p className="mt-2 text-muted">
        We'll extract the text, analyze it with AI, and generate your ATS score and
        recommendations.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">Resume file</label>
          <FileDropzone
            file={file}
            onFileSelected={setFile}
            error={fileError}
            setError={setFileError}
          />
        </div>

        <div>
          <label htmlFor="jobDescription" className="mb-2 block text-sm font-semibold text-ink">
            Job description <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="jobDescription"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value.slice(0, MAX_JOB_DESCRIPTION_CHARS))}
            rows={8}
            placeholder="Paste the job description here to get a job-match score and see missing skills/keywords…"
            className="w-full rounded-xl2 border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-signal-500"
          />
          <p className="mt-1 text-right text-xs text-muted">
            {jobDescription.length}/{MAX_JOB_DESCRIPTION_CHARS}
          </p>
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl2 border border-rose/20 bg-rose-50 p-4 text-sm text-rose"
          >
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={!file || !!fileError || isSubmitting}
          className="btn-primary w-full sm:w-auto"
        >
          Analyze resume <ArrowRight size={16} />
        </button>
      </form>
    </Section>
  );
}
