import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const STAGES = [
  "Reading resume",
  "Extracting information",
  "Analyzing skills",
  "Comparing job requirements",
  "Calculating ATS score",
  "Generating recommendations",
];

// These stages represent the overall analysis process, not separate backend requests.
// The actual work happens in a single /api/analyze call; this gives the user a sense
// of progress while they wait.
export default function AnalyzingStages() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 1400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card mx-auto max-w-md p-8" role="status" aria-live="polite">
      <p className="mb-6 text-center font-display text-lg font-semibold text-ink">
        Analyzing your resume…
      </p>
      <ul className="space-y-3">
        {STAGES.map((stage, i) => {
          const done = i < activeIndex;
          const current = i === activeIndex;
          return (
            <li key={stage} className="flex items-center gap-3 text-sm">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                  done
                    ? "border-signal-500 bg-signal-500 text-white"
                    : current
                    ? "border-signal-500 text-signal-600"
                    : "border-line text-muted"
                }`}
              >
                {done ? <Check size={13} /> : i + 1}
              </span>
              <span className={done || current ? "text-ink" : "text-muted"}>{stage}</span>
              {current && (
                <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-signal-500" />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
