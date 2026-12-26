import Link from "next/link";

interface MenuDiamondProps {
  label: string;
  href?: string;
}
export default function MenuDiamond({ label, href }: MenuDiamondProps) {
  const content = (
    <span className="-rotate-45 w-24 flex justify-center text-center font-semibold uppercase leading-6 tracking-[-0.02em]">
      {label}
    </span>
  );

  const layout = "size-38.5 flex justify-center items-center hover:bg-gray-300";

  if (href)
    return (
      <Link
        href={href}
        className={`bg-[#e1e1e2] hover:scale-105 transition-transform duration-300 ${layout}`}
      >
        {content}
      </Link>
    );
  return (
    <button
      className={`bg-[#f3f3f4] cursor-not-allowed ${layout}`}
      disabled
    >
      {content}
    </button>
  );
}
