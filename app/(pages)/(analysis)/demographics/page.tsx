"use client";
import CategoryBox from "@/component/CategoryBox";
import { useState } from "react";

const DemographicsPage = () => {
  const [category, setCategory] = useState<"race" | "age" | "gender">("race");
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
          value="Result"
        />
        <CategoryBox
          isSelected={category === "age"}
          onClick={() => {
            setCategory("age");
          }}
          label="age"
          value="Result"
        />
        <CategoryBox
          isSelected={category === "gender"}
          onClick={() => {
            setCategory("gender");
          }}
          label="sex"
          value="Result"
        />
      </div>
    </main>
  );
};

export default DemographicsPage;
