"use client";

import Link from "next/link";
import { usePathname, useSelectedLayoutSegments } from "next/navigation";

export default function Header() {
  const isHome = usePathname() === "/";
  const segments = useSelectedLayoutSegments();
  const isAnalysis = segments.includes("(analysis)");
  return (
    <nav className="flex flex-row h-16 w-full justify-between absolute z-1000 px-8 items-center">
      <div className="flex flex-row justify-center gap-4 items-center max-lg:origin-left max-lg:scale-75">
        <Link
          className="font-semibold text-sm leading-4 tracking-[-2%] uppercase whitespace-nowrap"
          href="/"
        >
          Skinstric
        </Link>
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="w-1 h-4.25 border border-r-0 border-foreground" />
          <p className="uppercase font-semibold text-sm leading-4 tracking-[-0.02em]">
            {isAnalysis ? "Analysis" : "Intro"}
          </p>
          <span className="w-1 h-4.25 border border-l-0 border-foreground" />
        </div>
      </div>
      {isHome && (
        <button className="text-[10px] leading-4 font-semibold bg-foreground text-background tracking-[-0.02em] uppercase px-4 py-2 max-lg:origin-right max-lg:scale-[0.8]">
          enter code
        </button>
      )}
    </nav>
  );
}
