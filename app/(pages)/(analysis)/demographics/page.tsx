"use client";
import CategoryBox from "@/component/analysis/CategoryBox";
import { useEffect, useState } from "react";
import { sortAges, sortScores } from "@/lib/sortScores";
import ScoreRow from "@/component/analysis/ScoreRow";
import ScoreCircle from "@/component/analysis/ScoreCircle";
import Link from "next/link";

const DemographicsPage = () => {
  const [category, setCategory] = useState<"race" | "age" | "gender">("race");
  const [picked, setPicked] = useState<Partial<Record<"race" | "age" | "gender", string>>>({});
  const [analysis, setAnalysis] = useState<Record<
    "race" | "age" | "gender",
    Record<string, number>
  > | null>(null);
  const [hasLooked, setHasLooked] = useState(false);

  function answerFor(name: "race" | "age" | "gender") {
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
  const currentScore = analysis?.[category][answerFor(category)] ?? 0;

  const heading = (
    <>
      <h2 className="absolute top-28.75 left-7.25 text-[72px] leading-16 tracking-[-0.06em] uppercase">
        Demographics
      </h2>
      <p className="absolute top-47.5 left-8 text-sm leading-6 uppercase">Predicted Race & Age</p>
    </>
  );
  if (hasLooked && !analysis) {
    return (
      <main className="flex flex-1 flex-col relative justify-center items-center gap-4">
        {heading}
        <p className="text-xl">No analysis data found. Please upload an image first.</p>
        <Link
          href="/result"
          className="px-6 py-2 bg-foreground text-background rounded hover:bg-gray-800"
        >
          Go to Upload Page or take a Picture with your device
        </Link>
      </main>
    );
  }
  return (
    <main className="flex flex-1 relative gap-4 px-8 pt-76 pb-28">
      {heading}
      <div className="flex flex-col gap-2">
        <CategoryBox
          isSelected={category === "race"}
          onClick={() => {
            setCategory("race");
          }}
          label="race"
          value={answerFor("race")}
        />
        <CategoryBox
          isSelected={category === "age"}
          onClick={() => {
            setCategory("age");
          }}
          label="age"
          value={answerFor("age")}
        />
        <CategoryBox
          isSelected={category === "gender"}
          onClick={() => {
            setCategory("gender");
          }}
          label="sex"
          value={answerFor("gender")}
        />
      </div>
      <div className="relative flex-1 bg-surface border-t border-foreground">
        <p className="px-4 pt-5 text-[40px] leading-10 tracking-tighter first-letter:uppercase">
          {answerFor(category)}
          {analysis && category === "age" && " y.o."}
        </p>
        <ScoreCircle score={currentScore} />
      </div>
      <div className="w-md shrink-0 bg-surface border-t border-foreground">
        <div className="h-12 px-4 flex justify-between items-center font-medium uppercase opacity-80 tracking-[-0.02em]">
          <span>{category === "gender" ? "sex" : category}</span>
          <span>A. I. Confidence</span>
        </div>
        {rows.map(([name, score]) => (
          <ScoreRow
            key={name}
            label={name}
            score={score}
            isSelected={name === answerFor(category)}
            onClick={() => setPicked({ ...picked, [category]: name })}
          />
        ))}
      </div>
      <p className="absolute bottom-10.5 left-1/2 -translate-x-1/2 text-[#a0a4ab] leading-6 tracking-[-0.02em] whitespace-nowrap">
        If A.I. estimate is wrong, select the correct one.
      </p>
    </main>
  );
};

export default DemographicsPage;
