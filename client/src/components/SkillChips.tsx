interface SkillChipsProps {
  items: string[];
  variant?: "neutral" | "positive" | "negative";
  emptyText?: string;
}

const variantClass: Record<string, string> = {
  neutral: "bg-paper border-line text-ink",
  positive: "bg-signal-50 border-signal-100 text-signal-700",
  negative: "bg-rose-50 border-rose/20 text-rose",
};

export default function SkillChips({ items, variant = "neutral", emptyText = "None found" }: SkillChipsProps) {
  if (!items || items.length === 0) {
    return <p className="text-sm text-muted">{emptyText}</p>;
  }
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className={`rounded-full border px-3 py-1 text-xs font-medium ${variantClass[variant]}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
