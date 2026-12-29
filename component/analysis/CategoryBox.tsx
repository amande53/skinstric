interface CategoryBoxProps {
  label: string;
  value: string;
  isSelected: boolean;
  onClick: () => void;
}

export default function CategoryBox({ label, value, isSelected, onClick }: CategoryBoxProps) {
  return (
    <button
      className={`w-full md:w-36 lg:w-52 h-20 md:h-26 px-4 pt-2.5 pb-3.25 border-t border-foreground flex flex-col justify-between items-start text-left font-semibold uppercase leading-6 tracking-[-0.02em] ${isSelected ? "bg-foreground text-background" : "bg-surface hover:bg-surface-hover"}`}
      onClick={onClick}
    >
      <span>{value}</span>
      <span>{label}</span>
    </button>
  );
}
