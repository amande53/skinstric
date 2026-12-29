import Link from "next/link";
import { FaPlay } from "react-icons/fa";

interface DiamondButtonProps {
  label: string;
  direction: "right" | "left";
  href?: string;
  onClick?: () => void;
  className?: string; // extra styles for the words
  shortLabel?: string; // phones show this word inside a bigger diamond
}
export default function DiamondButton({
  label,
  direction,
  href,
  onClick,
  className = "",
  shortLabel,
}: DiamondButtonProps) {
  const isLeft = "left" === direction;

  const content = (
    <>
      <span
        className={`text-sm leading-4 font-semibold uppercase tracking-[-0.02em] whitespace-nowrap text-foreground/70 ${className}`}
      >
        {label}
      </span>
      {/* This box is as wide as the turned diamond, so the gap to the words is right */}
      <div className="relative flex items-center justify-center size-11">
        <div className="absolute size-7.75 rotate-45 border border-foreground duration-300 transition-transform group-hover:scale-110" />
        <div className="duration-300 transition-transform group-hover:scale-105">
          <FaPlay className={`text-[11px] ${isLeft ? "rotate-180" : ""}`} />
        </div>
      </div>
    </>
  );

  // "group" lets the diamond react when any part of the button is hovered
  const layout = `group flex justify-center items-center gap-4 ${isLeft ? "flex-row-reverse" : ""} ${shortLabel ? "max-md:hidden" : ""}`;
  const phoneLayout =
    "md:hidden relative flex justify-center items-center size-12 text-xs font-semibold uppercase";
  const phoneContent = (
    <>
      <span className="absolute inset-0 rotate-45 border border-foreground" />
      <span className="relative">{shortLabel}</span>
    </>
  );

  if (href)
    return (
      <>
        <Link
          href={href}
          onClick={onClick}
          className={layout}
        >
          {content}
        </Link>
        {shortLabel && (
          <Link
            href={href}
            onClick={onClick}
            className={phoneLayout}
          >
            {phoneContent}
          </Link>
        )}
      </>
    );
  return (
    <button
      className={layout}
      onClick={onClick}
    >
      {content}
    </button>
  );
}
