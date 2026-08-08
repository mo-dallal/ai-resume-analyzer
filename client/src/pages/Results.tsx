import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import Section from "../components/Section";
import ScoreGauge from "../components/ScoreGauge";
import ScoreBar from "../components/ScoreBar";
import SkillChips from "../components/SkillChips";
import SeverityBadge from "../components/SeverityBadge";
import { useAnalysisStore } from "../hooks/useAnalysisStore";

export default function Results() {
  const { analysis, fileName } = useAnalysisStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!analysis) navigate("/analyze", { replace: true });
  }, [analysis, navigate]);

  if (!analysis) return null;

  const {
    candidate,
    summary,
    skills,
    education,
    experience,
    projects,
    certifications,
    atsScore,
    scores,
    jobMatch,
    strengths,
    weaknesses,
    recommendations,
    improvements,
  } = analysis;

  return (
    <>
      <Section className="!pb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="eyebrow">Analysis complete</span>
            <h1 className="mt-3 text-3xl font-semibold text-ink">
              {candidate.name || "Your resume"} — dashboard
            </h1>
            {fileName && <p className="mt-1 text-sm text-muted">Source file: {fileName}</p>}
          </div>
          <div className="flex gap-3 print:hidden">
            <Link to="/analyze" className="btn-secondary">
              Analyze another
            </Link>
            <button onClick={() => window.print()} className="btn-primary">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>
      </Section>

      {/* Scores */}
      <Section className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <div className="card flex flex-col items-center justify-center gap-2 p-8">
            <ScoreGauge score={atsScore} label="ATS Score" />
            <p className="max-w-[220px] text-center text-xs text-muted">
              AI-based estimate of ATS compatibility — not a guaranteed score from a real ATS
              system.
            </p>
          </div>
          <div className="card p-8">
            <h2 className="text-lg font-semibold text-ink">Score breakdown</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <ScoreBar label="ATS Compatibility" score={scores.atsCompatibility} />
              <ScoreBar label="Keyword Match" score={scores.keywordMatch} />
              <ScoreBar label="Skills Match" score={scores.skillsMatch} />
              <ScoreBar label="Experience Relevance" score={scores.experienceRelevance} />
              <ScoreBar label="Resume Structure" score={scores.structure} />
              <ScoreBar label="Content Quality" score={scores.contentQuality} />
            </div>
          </div>
        </div>
      </Section>

      {/* Job match */}
      {jobMatch && (
        <Section className="!pt-0">
          <div className="card p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-ink">Job description match</h2>
              <span className="font-display text-2xl font-semibold text-signal-600">
                {jobMatch.score}% match
              </span>
            </div>
            {jobMatch.explanation && (
              <p className="mt-2 text-sm text-muted">{jobMatch.explanation}</p>
            )}
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 text-sm font-semibold text-ink">Matching skills</h3>
                <SkillChips items={jobMatch.matchingSkills} variant="positive" emptyText="No direct matches found" />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-ink">Missing skills</h3>
                <SkillChips items={jobMatch.missingSkills} variant="negative" emptyText="No gaps detected" />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-ink">Matching keywords</h3>
                <SkillChips items={jobMatch.matchingKeywords} variant="positive" emptyText="No direct matches found" />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-ink">Missing keywords</h3>
                <SkillChips items={jobMatch.missingKeywords} variant="negative" emptyText="No gaps detected" />
              </div>
            </div>
            {jobMatch.experienceMatch && (
              <p className="mt-6 rounded-xl2 bg-paper p-4 text-sm text-muted">
                <span className="font-semibold text-ink">Experience relevance: </span>
                {jobMatch.experienceMatch}
              </p>
            )}
          </div>
        </Section>
      )}

      {/* Strengths / Weaknesses */}
      <Section className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <ThumbsUp size={18} className="text-signal-600" /> Strengths
            </h2>
            {strengths.length === 0 ? (
              <p className="mt-4 text-sm text-muted">No specific strengths were identified.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {strengths.map((s, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-500" />
                    {s}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="card p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <ThumbsDown size={18} className="text-rose" /> Weaknesses
            </h2>
            {weaknesses.length === 0 ? (
              <p className="mt-4 text-sm text-muted">No significant weaknesses were identified.</p>
            ) : (
              <ul className="mt-4 space-y-4">
                {weaknesses.map((w, i) => (
                  <li key={i} className="border-b border-line pb-4 last:border-none last:pb-0">
                    <div className="flex items-center gap-2">
                      <SeverityBadge severity={w.severity} />
                      <span className="text-sm font-semibold text-ink">{w.problem}</span>
                    </div>
                    {w.explanation && <p className="mt-1.5 text-sm text-muted">{w.explanation}</p>}
                    {w.fix && (
                      <p className="mt-1.5 text-sm text-signal-700">
                        <span className="font-semibold">Fix: </span>
                        {w.fix}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Section>

      {/* Skills */}
      <Section className="!pt-0">
        <div className="card p-8">
          <h2 className="text-lg font-semibold text-ink">Skills</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <h3 className="mb-2 text-sm font-semibold text-ink">Technical</h3>
              <SkillChips items={skills.technical} />
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold text-ink">Tools</h3>
              <SkillChips items={skills.tools} />
            </div>
            <div>
              <h3 className="mb-2 text-sm font-semibold text-ink">Soft skills</h3>
              <SkillChips items={skills.soft} />
            </div>
          </div>
        </div>
      </Section>

      {/* Summary */}
      {summary.text && (
        <Section className="!pt-0">
          <div className="card p-8">
            <h2 className="text-lg font-semibold text-ink">Professional summary</h2>
            <p className="mt-3 rounded-xl2 bg-paper p-4 text-sm italic text-muted">
              "{summary.text}"
            </p>
            {summary.feedback && <p className="mt-3 text-sm text-muted">{summary.feedback}</p>}
          </div>
        </Section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Section className="!pt-0">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-ink">
            <Briefcase size={18} className="text-signal-600" /> Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp, i) => (
              <div key={i} className="card p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">
                    {exp.jobTitle}
                    {exp.company && <span className="font-normal text-muted"> · {exp.company}</span>}
                  </h3>
                  <span className="font-mono text-xs text-muted">
                    {exp.startDate} — {exp.endDate || "Present"}
                  </span>
                </div>
                {exp.responsibilities.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {exp.responsibilities.map((r, j) => (
                      <li key={j}>{r}</li>
                    ))}
                  </ul>
                )}
                {exp.achievements.length > 0 && (
                  <ul className="mt-3 space-y-1.5">
                    {exp.achievements.map((a, j) => (
                      <li key={j} className="flex gap-2 text-sm text-signal-700">
                        <Award size={14} className="mt-0.5 shrink-0" /> {a}
                      </li>
                    ))}
                  </ul>
                )}
                {exp.technologies.length > 0 && (
                  <div className="mt-4">
                    <SkillChips items={exp.technologies} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <Section className="!pt-0">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-ink">
            <Rocket size={18} className="text-signal-600" /> Projects
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p, i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-ink">{p.name}</h3>
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-medium text-signal-600 underline"
                    >
                      View
                    </a>
                  )}
                </div>
                {p.description && <p className="mt-2 text-sm text-muted">{p.description}</p>}
                {p.technologies.length > 0 && (
                  <div className="mt-3">
                    <SkillChips items={p.technologies} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Education + Certifications */}
      {(education.length > 0 || certifications.length > 0) && (
        <Section className="!pt-0">
          <div className="grid gap-6 lg:grid-cols-2">
            {education.length > 0 && (
              <div className="card p-8">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <GraduationCap size={18} className="text-signal-600" /> Education
                </h2>
                <ul className="mt-4 space-y-4">
                  {education.map((ed, i) => (
                    <li key={i}>
                      <p className="text-sm font-semibold text-ink">{ed.degree}</p>
                      <p className="text-sm text-muted">
                        {ed.university}
                        {ed.field ? ` · ${ed.field}` : ""}
                      </p>
                      <p className="font-mono text-xs text-muted">
                        {ed.graduationDate}
                        {ed.gpa ? ` · GPA ${ed.gpa}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {certifications.length > 0 && (
              <div className="card p-8">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <ShieldCheck size={18} className="text-signal-600" /> Certifications
                </h2>
                <ul className="mt-4 space-y-3">
                  {certifications.map((c, i) => (
                    <li key={i} className="text-sm">
                      <span className="font-semibold text-ink">{c.name}</span>
                      <span className="text-muted"> — {c.organization}</span>
                      {c.date && <span className="ml-1 font-mono text-xs text-muted">({c.date})</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <Section className="!pt-0">
          <div className="card p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
              <Lightbulb size={18} className="text-signal-600" /> Recommendations
            </h2>
            <ul className="mt-4 space-y-3">
              {recommendations.map((r, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted">
                  <ArrowRight size={14} className="mt-0.5 shrink-0 text-signal-600" /> {r}
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* Improvements */}
      {improvements.length > 0 && (
        <Section className="!pt-0 !pb-24">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-ink">
            <Sparkles size={18} className="text-signal-600" /> Suggested rewrites
          </h2>
          <div className="space-y-4">
            {improvements.map((imp, i) => (
              <div key={i} className="card p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                      Current
                    </p>
                    <p className="rounded-xl2 bg-paper p-3 text-sm text-muted">{imp.current}</p>
                  </div>
                  <div>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-signal-700">
                      Improved
                    </p>
                    <p className="rounded-xl2 bg-signal-50 p-3 text-sm text-ink">{imp.improved}</p>
                  </div>
                </div>
                {imp.reason && (
                  <p className="mt-3 flex items-start gap-2 text-xs text-muted">
                    <AlertTriangle size={13} className="mt-0.5 shrink-0" /> {imp.reason}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
