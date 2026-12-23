"use client";
import DiamondButton from "@/component/DiamondButton";
import { useState } from "react";

const TestingPage = () => {
  const [name, setName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [step, setStep] = useState<"name" | "city">("name");
  const [error, setError] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const answer = (onName ? name : city).trim();
    const regex = /[^\p{L}\s'.-]/u;

    if (answer === "") {
      setError(`Please enter your ${step}`);
      return;
    }
    if (regex.test(answer)) {
      setError(`Please enter a valid ${step} without numbers or special characters`);
      return;
    }
    setError("");
    setStep("city");
  };

  const onName = step === "name";

  return (
    <main className="flex flex-1  justify-center items-center relative overflow-hidden">
      <h1 className="absolute top-5.5 left-8 uppercase font-semibold text-base leading-6 tracking-[-2%]">
        To start analysis
      </h1>
      <div className="absolute bottom-10 left-8">
        <DiamondButton
          direction="left"
          label="Back"
          href="/"
        />
      </div>
      <form
        className="flex flex-col items-center"
        onSubmit={handleSubmit}
      >
        <p className="uppercase  opacity-40 text-sm leading-6 h-6">Click to type</p>
        <p className="text-red-500 text-sm mb-2">{error}</p>
        <input
          type="text"
          value={onName ? name : city}
          onChange={onName ? (e) => setName(e.target.value) : (e) => setCity(e.target.value)}
          placeholder={onName ? "Introduce Yourself" : "Where are you from?"}
          className="text-[60px] placeholder-[#1a1b1c] text-center tracking-[-7%] leading-16 border-b w-110 outline-none"
        />
      </form>
    </main>
  );
};

export default TestingPage;
