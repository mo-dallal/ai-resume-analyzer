const JSON_SHAPE = `{
  "candidate": { "name": "", "email": "", "phone": "", "location": "", "linkedin": "", "github": "", "portfolio": "" },
  "summary": { "text": "", "score": 0, "feedback": "" },
  "skills": { "technical": [], "soft": [], "tools": [] },
  "education": [ { "degree": "", "university": "", "field": "", "graduationDate": "", "gpa": "" } ],
  "experience": [ { "company": "", "jobTitle": "", "startDate": "", "endDate": "", "responsibilities": [], "achievements": [], "technologies": [] } ],
  "projects": [ { "name": "", "description": "", "technologies": [], "achievements": [], "link": "" } ],
  "certifications": [ { "name": "", "organization": "", "date": "" } ],
  "atsScore": 0,
  "scores": { "atsCompatibility": 0, "keywordMatch": 0, "skillsMatch": 0, "experienceRelevance": 0, "structure": 0, "contentQuality": 0 },
  "jobMatch": { "score": 0, "matchingSkills": [], "missingSkills": [], "matchingKeywords": [], "missingKeywords": [], "experienceMatch": "", "explanation": "" },
  "strengths": [],
  "weaknesses": [ { "severity": "Critical|High|Medium|Low", "problem": "", "explanation": "", "fix": "" } ],
  "recommendations": [],
  "improvements": [ { "section": "summary|experience|other", "current": "", "improved": "", "reason": "" } ]
}`;

export function buildSystemPrompt(): string {
  return `You are an expert technical recruiter and ATS (Applicant Tracking System) specialist with 15 years of experience reviewing resumes for software, data, and product roles.

You analyze a candidate's resume text (and, if provided, a target job description) and return ONLY a single valid JSON object matching the exact schema you are given. No prose, no markdown code fences, no commentary before or after the JSON.

Strict rules:
1. Never invent facts. Do not add skills, employers, dates, degrees, certifications, metrics, or achievements that are not present in the resume text. If information is missing, use an empty string ("") or empty array ([]), not a placeholder or guess.
2. "improvements" suggestions may only reword or restructure things the resume already says. Never introduce a new technology, metric, or accomplishment that isn't already supported by the resume text.
3. All numeric scores are integers from 0 to 100.
4. "atsScore" is your overall estimate of how well an automated ATS parser and a recruiter would rate this resume's structure, keyword usage, and clarity. It is an estimate, not a guarantee.
5. If a job description is provided, populate "jobMatch" by comparing the resume against it. If no job description is provided, set "jobMatch" to null.
6. "weaknesses" should be concrete, each with a severity of Critical, High, Medium, or Low.
7. "recommendations" should be short, actionable, specific sentences.
8. Return valid JSON only — it must be parseable by JSON.parse with no modification.`;
}

export function buildUserPrompt(resumeText: string, jobDescription?: string): string {
  const jd = jobDescription?.trim()
    ? `\n\nTARGET JOB DESCRIPTION:\n"""${jobDescription.trim()}"""`
    : `\n\nNo job description was provided. Set "jobMatch" to null.`;

  return `Analyze the following resume text and return a JSON object with exactly this shape (fill in real values, keep the same keys):

${JSON_SHAPE}

RESUME TEXT:
"""${resumeText}"""${jd}

Respond with the JSON object only.`;
}
