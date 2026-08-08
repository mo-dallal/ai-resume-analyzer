import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileSearch,
  Gauge,
  ListChecks,
  Lock,
  Sparkles,
  Target,
  UploadCloud,
} from "lucide-react";
import Section from "../components/Section";
import HeroScan from "../components/HeroScan";

const FEATURES = [
  {
    icon: Gauge,
    title: "ATS score estimate",
    body: "Get a 0–100 estimate of how well your resume would parse and rank with automated screening systems.",
  },
  {
    icon: Target,
    title: "Job description matching",
    body: "Paste a job description and see exactly which skills and keywords you match — and which you're missing.",
  },
  {
    icon: FileSearch,
    title: "Weakness detection",
    body: "Find weak summaries, missing metrics, generic phrasing, and structural issues, ranked by severity.",
  },
  {
    icon: Sparkles,
    title: "Rewrite suggestions",
    body: "See specific, grounded rewrites for weak bullet points — based only on what's already in your resume.",
  },
];

const STEPS = [
  {
    title: "Upload your resume",
    body: "Drop in a PDF, DOCX, or TXT file. Optionally paste the job description you're targeting.",
  },
  {
    title: "AI reads and structures it",
    body: "Your resume text is parsed and sent to an LLM that extracts your experience, skills, and education.",
  },
  {
    title: "Review your dashboard",
    body: "See your ATS score, job match, weaknesses, and concrete recommendations — all in one place.",
  },
];

export default function Landing() {
  return (
    <>
      <Section className="grid items-center gap-14 !pb-10 !pt-14 sm:!pt-20 lg:grid-cols-2">
        <div className="animate-fade-up">
          <span className="eyebrow">AI-powered resume review</span>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl">
            Know exactly how your resume reads to a recruiter — and a robot.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Upload your resume and get an instant ATS score, job-description match, and
            specific, grounded suggestions to improve it. No fabricated skills, no vague advice.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/analyze" className="btn-primary">
              Analyze my resume <ArrowRight size={16} />
            </Link>
            <a href="#how-it-works" className="btn-secondary">
              See how it works
            </a>
          </div>
          <p className="mt-6 text-xs text-muted">
            Files are processed on request and not stored afterward. See the privacy section below.
          </p>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <HeroScan />
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-signal-50 text-signal-600">
                <Icon size={18} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="how-it-works" className="border-t border-line">
        <span className="eyebrow">Process</span>
        <h2 className="mt-3 text-3xl font-semibold text-ink">How it works</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title}>
              <span className="font-mono text-sm text-signal-600">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="privacy" className="border-t border-line">
        <div className="card flex flex-col gap-6 p-8 sm:flex-row sm:items-start">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-signal-50 text-signal-600">
            <Lock size={20} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-ink">Your resume is sensitive. We treat it that way.</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li className="flex gap-2">
                <ListChecks size={16} className="mt-0.5 shrink-0 text-signal-600" />
                Uploaded files are processed in memory and are not written to persistent storage.
              </li>
              <li className="flex gap-2">
                <ListChecks size={16} className="mt-0.5 shrink-0 text-signal-600" />
                Resume content is never logged, and API keys are never sent to your browser.
              </li>
              <li className="flex gap-2">
                <ListChecks size={16} className="mt-0.5 shrink-0 text-signal-600" />
                The ATS score is an AI-based estimate — not a guaranteed result from any real
                ATS product.
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section className="border-t border-line !pb-24 text-center">
        <UploadCloud className="mx-auto text-signal-600" size={28} />
        <h2 className="mt-4 text-2xl font-semibold text-ink">Ready to see your score?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          It takes less than a minute. Upload a resume to get started.
        </p>
        <Link to="/analyze" className="btn-primary mt-6">
          Analyze my resume <ArrowRight size={16} />
        </Link>
      </Section>
    </>
  );
}
