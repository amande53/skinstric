interface CategoryBoxProps {
  label: string;
  value: string;
  isSelected: boolean;
  onClick: () => void;
}

export default function CategoryBox({ label, value, isSelected, onClick }: CategoryBoxProps) {
  return (
    <button
      className={`w-52 h-26 px-4 pt-2.5 pb-3.25 border-t border-[#1a1b1c] flex flex-col justify-between items-start font-semibold uppercase leading-6 tracking-[-0.02em] ${isSelected ? "bg-[#1a1b1c] text-[#fcfcfc]" : "bg-[#f3f3f4] hover:bg-[#e1e1e2]"}`}
      onClick={onClick}
    >
      <span>{value}</span>
      <span>{label}</span>
    </button>
  );
}
