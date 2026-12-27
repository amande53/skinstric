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

  return (
    <div className="absolute top-21.5 left-8 flex flex-col">
      {titles[group] && (
        <h1 className="uppercase font-semibold text-base leading-6 tracking-[-2%]">
          {titles[group]}
        </h1>
      )}
      {heading && (
        <h2 className="mt-1.25 mb-0.75 -ml-0.75 text-[72px] leading-16 tracking-[-0.06em] uppercase">
          {heading}
        </h2>
      )}
      {subtitle && <p className="mt-2 text-sm leading-6 uppercase">{subtitle}</p>}
    </div>
  );
}
