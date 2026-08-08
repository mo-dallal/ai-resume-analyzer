import { z } from "zod";

// Every field has a safe default via .catch() / .default() so that a mostly-correct
// AI response doesn't get rejected wholesale just because one optional field is missing.

const str = z.string().catch("");
const strArr = z.array(z.string()).catch([]);
const score = z.number().min(0).max(100).catch(0);

export const candidateSchema = z.object({
  name: str,
  email: str,
  phone: str,
  location: str,
  linkedin: str,
  github: str,
  portfolio: str,
});

export const summarySchema = z.object({
  text: str,
  score: score,
  feedback: str,
});

export const skillsSchema = z.object({
  technical: strArr,
  soft: strArr,
  tools: strArr,
});

export const educationItemSchema = z.object({
  degree: str,
  university: str,
  field: str,
  graduationDate: str,
  gpa: str,
});

export const experienceItemSchema = z.object({
  company: str,
  jobTitle: str,
  startDate: str,
  endDate: str,
  responsibilities: strArr,
  achievements: strArr,
  technologies: strArr,
});

export const projectItemSchema = z.object({
  name: str,
  description: str,
  technologies: strArr,
  achievements: strArr,
  link: str,
});

export const certificationItemSchema = z.object({
  name: str,
  organization: str,
  date: str,
});

export const scoresSchema = z.object({
  atsCompatibility: score,
  keywordMatch: score,
  skillsMatch: score,
  experienceRelevance: score,
  structure: score,
  contentQuality: score,
});

export const jobMatchSchema = z
  .object({
    score: score,
    matchingSkills: strArr,
    missingSkills: strArr,
    matchingKeywords: strArr,
    missingKeywords: strArr,
    experienceMatch: str,
    explanation: str,
  })
  .nullable()
  .catch(null);

export const weaknessSchema = z.object({
  severity: z
    .enum(["Critical", "High", "Medium", "Low"])
    .catch("Medium"),
  problem: str,
  explanation: str,
  fix: str,
});

export const improvementSchema = z.object({
  section: z.enum(["summary", "experience", "other"]).catch("other"),
  current: str,
  improved: str,
  reason: str,
});

const emptyCandidate = { name: "", email: "", phone: "", location: "", linkedin: "", github: "", portfolio: "" };
const emptySummary = { text: "", score: 0, feedback: "" };
const emptySkills = { technical: [], soft: [], tools: [] };
const emptyScores = {
  atsCompatibility: 0,
  keywordMatch: 0,
  skillsMatch: 0,
  experienceRelevance: 0,
  structure: 0,
  contentQuality: 0,
};

export const resumeAnalysisSchema = z.object({
  candidate: candidateSchema.catch(emptyCandidate),
  summary: summarySchema.catch(emptySummary),
  skills: skillsSchema.catch(emptySkills),
  education: z.array(educationItemSchema).catch([]),
  experience: z.array(experienceItemSchema).catch([]),
  projects: z.array(projectItemSchema).catch([]),
  certifications: z.array(certificationItemSchema).catch([]),
  atsScore: score,
  scores: scoresSchema.catch(emptyScores),
  jobMatch: jobMatchSchema,
  strengths: strArr,
  weaknesses: z.array(weaknessSchema).catch([]),
  recommendations: strArr,
  improvements: z.array(improvementSchema).catch([]),
});

export type ValidatedResumeAnalysis = z.infer<typeof resumeAnalysisSchema>;
