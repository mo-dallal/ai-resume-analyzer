export interface Candidate {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
}

export interface Summary {
  text: string;
  score: number;
  feedback: string;
}

export interface Skills {
  technical: string[];
  soft: string[];
  tools: string[];
}

export interface EducationItem {
  degree: string;
  university: string;
  field: string;
  graduationDate: string;
  gpa: string;
}

export interface ExperienceItem {
  company: string;
  jobTitle: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export interface ProjectItem {
  name: string;
  description: string;
  technologies: string[];
  achievements: string[];
  link: string;
}

export interface CertificationItem {
  name: string;
  organization: string;
  date: string;
}

export interface Scores {
  atsCompatibility: number;
  keywordMatch: number;
  skillsMatch: number;
  experienceRelevance: number;
  structure: number;
  contentQuality: number;
}

export interface JobMatch {
  score: number;
  matchingSkills: string[];
  missingSkills: string[];
  matchingKeywords: string[];
  missingKeywords: string[];
  experienceMatch: string;
  explanation: string;
}

export type Severity = "Critical" | "High" | "Medium" | "Low";

export interface Weakness {
  severity: Severity;
  problem: string;
  explanation: string;
  fix: string;
}

export interface Improvement {
  section: "summary" | "experience" | "other";
  current: string;
  improved: string;
  reason: string;
}

export interface ResumeAnalysis {
  candidate: Candidate;
  summary: Summary;
  skills: Skills;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  atsScore: number;
  scores: Scores;
  jobMatch: JobMatch | null;
  strengths: string[];
  weaknesses: Weakness[];
  recommendations: string[];
  improvements: Improvement[];
}
