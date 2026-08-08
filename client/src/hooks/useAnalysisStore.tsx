import { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { ResumeAnalysis } from "../types/analysis";

interface AnalysisState {
  analysis: ResumeAnalysis | null;
  fileName: string | null;
  fileSize: number | null;
  jobDescriptionProvided: boolean;
  setResult: (analysis: ResumeAnalysis, fileName: string, fileSize: number, hasJobDescription: boolean) => void;
  clear: () => void;
}

const AnalysisContext = createContext<AnalysisState | null>(null);

export function AnalysisProvider({ children }: { children: ReactNode }) {
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number | null>(null);
  const [jobDescriptionProvided, setJobDescriptionProvided] = useState(false);

  const value = useMemo<AnalysisState>(
    () => ({
      analysis,
      fileName,
      fileSize,
      jobDescriptionProvided,
      setResult: (a, name, size, hasJd) => {
        setAnalysis(a);
        setFileName(name);
        setFileSize(size);
        setJobDescriptionProvided(hasJd);
      },
      clear: () => {
        setAnalysis(null);
        setFileName(null);
        setFileSize(null);
        setJobDescriptionProvided(false);
      },
    }),
    [analysis, fileName, fileSize, jobDescriptionProvided]
  );

  return <AnalysisContext.Provider value={value}>{children}</AnalysisContext.Provider>;
}

export function useAnalysisStore(): AnalysisState {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error("useAnalysisStore must be used within an AnalysisProvider");
  return ctx;
}
