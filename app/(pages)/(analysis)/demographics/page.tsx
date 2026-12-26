"use client";
import CategoryBox from "@/component/CategoryBox";
import { useEffect, useState } from "react";
import { sortScores } from "@/lib/sortScores";

const DemographicsPage = () => {
  const [category, setCategory] = useState<"race" | "age" | "gender">("race");
  const [analysis, setAnalysis] = useState<Record<
    "race" | "age" | "gender",
    Record<string, number>
  > | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem("analysis");
    if (saved) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage only exists in the browser
      setAnalysis(JSON.parse(saved));
    }
  }, []);
  return (
    <main className="flex flex-1 relative gap-4 px-8 pt-76 pb-28">
      <h2 className="absolute top-28.75 left-7.25 text-[72px] leading-16 tracking-[-0.06em] uppercase">
        Demographics
      </h2>
      <p className="absolute top-47.5 left-8 text-sm leading-6 uppercase">Predicted Race & Age</p>
      <div className="flex flex-col gap-2">
        <CategoryBox
          isSelected={category === "race"}
          onClick={() => {
            setCategory("race");
          }}
          label="race"
          value={analysis ? sortScores(analysis.race)[0][0] : ""}
        />
        <CategoryBox
          isSelected={category === "age"}
          onClick={() => {
            setCategory("age");
          }}
          label="age"
          value={analysis ? sortScores(analysis.age)[0][0] : ""}
        />
        <CategoryBox
          isSelected={category === "gender"}
          onClick={() => {
            setCategory("gender");
          }}
          label="sex"
          value={analysis ? sortScores(analysis.gender)[0][0] : ""}
        />
      </div>
    </main>
  );
};

export default DemographicsPage;
