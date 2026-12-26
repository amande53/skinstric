"use client";

import Link from "next/link";
import { usePathname, useSelectedLayoutSegment, useSelectedLayoutSegments } from "next/navigation";

export default function Header() {
  const isHome = usePathname() === "/";
  const segments = useSelectedLayoutSegments();
  const isAnalysis = segments.includes("(analysis)");
  return (
    <nav className="flex flex-row h-16 w-full justify-between absolute z-1000 px-8 items-center">
      <div className="flex flex-row justify-center gap-4 items-center">
        <Link
          className="font-semibold text-sm leading-4 tracking-[-0.02em] uppercase whitespace-nowrap"
          href="/"
        >
          Skinstric
        </Link>
        <div className="flex items-center gap-1.5 opacity-60">
          <span className="w-1 h-4.25 border border-r-0 border-[#1a1b1c]" />
          <p className="uppercase font-semibold text-sm leading-4 tracking-[-0.02em]">
            {isAnalysis ? "Analysis" : "Intro"}
          </p>
          <span className="w-1 h-4.25 border border-l-0 border-[#1a1b1c]" />
        </div>
      </div>
      {isHome && (
        <button className="text-[10px] leading-4 font-semibold bg-[#1a1b1c] text-[#fcfcfc] tracking-[-0.02em] uppercase px-4 py-2">
          enter code
        </button>
      )}
    </nav>
  );
}
