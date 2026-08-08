import { Severity } from "../types/analysis";

const styles: Record<Severity, string> = {
  Critical: "bg-rose-50 text-rose border border-rose/20",
  High: "bg-amber-50 text-amber border border-amber/20",
  Medium: "bg-signal-50 text-signal-700 border border-signal-100",
  Low: "bg-line/50 text-muted border border-line",
};

export default function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${styles[severity]}`}>
      {severity}
    </span>
  );
}
