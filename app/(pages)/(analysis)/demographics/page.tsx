"use client";
import CategoryBox from "@/component/analysis/CategoryBox";
import { useEffect, useState } from "react";
import { sortAges, sortScores } from "@/lib/sortScores";
import ScoreRow from "@/component/analysis/ScoreRow";
import ScoreCircle from "@/component/analysis/ScoreCircle";
import NoData from "@/component/analysis/NoData";

type Category = "race" | "age" | "gender";
const categories: { name: Category; label: string }[] = [
  { name: "race", label: "race" },
  { name: "age", label: "age" },
  { name: "gender", label: "sex" },
];

const DemographicsPage = () => {
  const [category, setCategory] = useState<Category>("race");
  const [picked, setPicked] = useState<Partial<Record<Category, string>>>({});
  const [analysis, setAnalysis] = useState<Record<Category, Record<string, number>> | null>(null);
  const [hasLooked, setHasLooked] = useState(false);

  function answerFor(name: Category) {
    if (!analysis) return "";
    return picked[name] ?? sortScores(analysis[name])[0][0];
  }

  useEffect(() => {
    const saved = localStorage.getItem("analysis");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
      setAnalysis(JSON.parse(saved));
      setPicked({}); // new results shouldn't show picks from an older photo
    }
    setHasLooked(true);
  }, []);

  const sortRows = category === "age" ? sortAges : sortScores;
  const rows = analysis ? sortRows(analysis[category]) : [];
  const currentAnswer = answerFor(category);
  const currentScore = analysis?.[category][currentAnswer] ?? 0;

  if (hasLooked && !analysis) return <NoData />;

  return (
    <main className="flex flex-1 flex-col md:flex-row relative gap-4 px-8 pt-56 md:pt-76 pb-40 md:pb-28">
      <div className="flex flex-col gap-2">
        {categories.map(({ name, label }) => (
          <CategoryBox
            key={name}
            label={label}
            isSelected={category === name}
            onClick={() => {
              setCategory(name);
            }}
            value={answerFor(name)}
          />
        ))}
      </div>
      <div className="relative flex-1 bg-surface border-t border-foreground">
        <p className="px-4 pt-5 text-[40px] leading-10 tracking-tighter first-letter:uppercase">
          {currentAnswer}
          {analysis && category === "age" && " y.o."}
        </p>
        <ScoreCircle score={currentScore} />
      </div>
      <div className="w-full md:w-60 lg:w-md shrink-0 bg-surface border-t border-foreground">
        <div className="h-12 px-4 flex justify-between items-center font-medium uppercase opacity-80 tracking-[-0.02em]">
          <span>{category === "gender" ? "sex" : category}</span>
          <span>A. I. Confidence</span>
        </div>
        {rows.map(([name, score]) => (
          <ScoreRow
            key={name}
            label={name}
            score={score}
            isSelected={name === currentAnswer}
            onClick={() => setPicked({ ...picked, [category]: name })}
          />
        ))}
      </div>
      <p className="absolute bottom-28 md:bottom-10.5 left-1/2 -translate-x-1/2 text-sm md:text-base text-[#a0a4ab] leading-6 tracking-[-0.02em] whitespace-nowrap">
        If A.I. estimate is wrong, select the correct one.
      </p>
      {/* On phones, Back and Home sit on this bar so the page can scroll behind them */}
      <div className="md:hidden fixed inset-x-0 bottom-0 h-24 bg-background" />
    </main>
  );
};

export default DemographicsPage;
