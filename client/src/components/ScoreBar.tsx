import { scoreTone } from "../utils/format";

const toneClass: Record<string, string> = {
  signal: "bg-signal-500",
  amber: "bg-amber",
  rose: "bg-rose",
};

interface ScoreBarProps {
  label: string;
  score: number;
}

export default function ScoreBar({ label, score }: ScoreBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        <span className="font-mono text-xs text-muted">{clamped}/100</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full ${toneClass[scoreTone(clamped)]}`}
          style={{ width: `${clamped}%`, transition: "width 0.8s ease-out" }}
        />
      </div>
    </div>
  );
}
