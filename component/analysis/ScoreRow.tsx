interface ScoreRowProps {
  label: string;
  score: number;
  isSelected: boolean;
  onClick: () => void;
}
export default function ScoreRow({ label, score, isSelected, onClick }: ScoreRowProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full h-12 px-4 flex items-center gap-3 md:text-sm lg:text-base whitespace-nowrap capitalize tracking-[-0.02em] ${isSelected ? "bg-foreground text-background" : "hover:bg-surface-hover"}`}
    >
      <span
        className={`size-2 mx-0.5 rotate-45 border border-current ${isSelected ? "bg-current" : ""}`}
      />
      <span>{label}</span>
      <span className="ml-auto">{(score * 100).toFixed(2)} %</span>
    </button>
  );
}
