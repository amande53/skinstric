import Link from "next/link";
import { FaPlay } from "react-icons/fa";

interface DiamondButtonProps {
  label: string;
  direction: "right" | "left";
  href?: string;
  onClick?: () => void;
}
export default function DiamondButton({ label, direction, href, onClick }: DiamondButtonProps) {
  const isLeft = "left" === direction;

  const content = (
    <>
      <span className="text-sm font-semibold uppercase text-[#1a1b1c]/70">{label}</span>
      <div className="w-8 h-8 border border-[#1a1b1c] flex items-center justify-center  rotate-45">
        <FaPlay className={`text-[10px] ${isLeft ? "rotate-135" : "-rotate-45"}`} />
      </div>
    </>
  );

  if (href)
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`flex justify-center items-center gap-4 ${isLeft ? "flex-row-reverse" : ""}`}
      >
        {content}
      </Link>
    );
  return (
    <button
      className={`flex justify-center items-center gap-4 ${isLeft ? "flex-row-reverse" : ""}`}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
