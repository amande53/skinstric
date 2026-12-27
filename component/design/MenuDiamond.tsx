import Link from "next/link";
import DottedDiamond from "./DottedDiamond";

interface MenuDiamondProps {
  label: string;
  href?: string;
  outline: number;
}
export default function MenuDiamond({ label, href, outline }: MenuDiamondProps) {
  const content = (
    <span className="-rotate-45 w-24 flex justify-center text-center font-semibold uppercase leading-6 tracking-[-0.02em]">
      {label}
    </span>
  );

  const layout = "size-38.5 flex justify-center items-center hover:bg-gray-300";
  return (
    <div className="group">
      <DottedDiamond
        size={outline}
        className="top-1/2 left-1/2 -translate-1/2 rotate-45 -z-10 scale-60 opacity-0 transition-all duration-400 group-hover:scale-100 group-hover:opacity-100"
      />
      {href ? (
        <Link
          href={href}
          className={`bg-surface-hover hover:scale-105 transition-transform duration-300 ${layout} `}
        >
          {content}
        </Link>
      ) : (
        <button
          className={`bg-surface cursor-not-allowed ${layout}`}
          disabled
        >
          {content}
        </button>
      )}
    </div>
  );
}
