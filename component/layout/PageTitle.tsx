"use client";

import { useSelectedLayoutSegments } from "next/navigation";

// The small title comes from the ( ) folder a page is in
const titles: Record<string, string> = {
  "(intro)": "To start analysis",
  "(analysis)": "A. I. Analysis",
};

// Extra text for the pages that have it
const details: Record<string, { heading?: string; subtitle?: React.ReactNode }> = {
  select: {
    subtitle: (
      <>
        A. I. has estimated the following. <br /> Fix estimated information if needed.
      </>
    ),
  },
  demographics: { heading: "Demographics", subtitle: "Predicted Race & Age" },
};

// Use this in app/(pages)/layout.tsx: the hook only sees folders below the layout it's in
export default function PageTitle() {
  const [group, page] = useSelectedLayoutSegments();
  const { heading, subtitle } = details[page] ?? {};

  const isIntro = group === "(intro)";

  return (
    <div className={`absolute left-8 md:top-21.5 flex flex-col ${isIntro ? "top-21" : "top-15"}`}>
      {titles[group] && (
        <h1 className={`uppercase font-semibold leading-6 tracking-[-2%] ${isIntro ? "text-xs md:text-sm lg:text-base" : "text-base"}`}>
          {titles[group]}
        </h1>
      )}
      {heading && (
        <h2 className="mt-1.25 mb-0.75 -ml-0.75 text-[40px] leading-10 md:text-[72px] md:leading-16 tracking-[-0.06em] uppercase">
          {heading}
        </h2>
      )}
      {subtitle && <p className="mt-2 text-sm leading-6 uppercase">{subtitle}</p>}
    </div>
  );
}
