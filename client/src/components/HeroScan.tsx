export default function HeroScan() {
  const lines = [92, 68, 80, 55, 74, 60, 88, 50];
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="card relative overflow-hidden p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-rose/60" />
          <span className="h-2 w-2 rounded-full bg-amber/60" />
          <span className="h-2 w-2 rounded-full bg-signal-500/60" />
          <span className="ml-auto font-mono text-[10px] uppercase tracking-widest text-muted">
            resume.pdf
          </span>
        </div>
        <div className="space-y-2.5">
          {lines.map((w, i) => (
            <div key={i} className="h-2.5 rounded-full bg-line" style={{ width: `${w}%` }} />
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["React", "Node.js", "SQL", "AWS"].map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-signal-100 bg-signal-50 px-2.5 py-1 text-[11px] font-medium text-signal-700"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Animated scan line sweeping the document */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[45%] overflow-hidden">
          <div className="h-0.5 w-full animate-scan bg-gradient-to-r from-transparent via-signal-500 to-transparent shadow-[0_0_12px_2px_rgba(14,124,107,0.5)]" />
        </div>
      </div>

      <div className="card absolute -bottom-6 -right-6 flex items-center gap-3 px-4 py-3">
        <div className="relative h-10 w-10">
          <svg viewBox="0 0 36 36" className="-rotate-90">
            <circle cx="18" cy="18" r="15" fill="none" stroke="#E4E7E2" strokeWidth="4" />
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="#0E7C6B"
              strokeWidth="4"
              strokeDasharray="94.2"
              strokeDashoffset="12"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div>
          <p className="font-display text-sm font-semibold leading-none text-ink">87</p>
          <p className="mt-0.5 text-[11px] text-muted">ATS Score</p>
        </div>
      </div>
    </div>
  );
}
