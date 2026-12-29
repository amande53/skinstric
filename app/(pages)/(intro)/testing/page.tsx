"use client";
import { useEffect, useState } from "react";
import ProceedButton from "@/component/intro/ProceedButton";
import SpinningDiamonds from "@/component/design/SpinningDiamonds";
import LoadingDots from "@/component/design/LoadingDots";
import { sendUser } from "@/lib/sendUser";

const TestingPage = () => {
  const [name, setName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [step, setStep] = useState<"name" | "city" | "loading" | "done">("name");
  const [error, setError] = useState<string>("");
  const isAsking = step === "name" || step === "city";
  const sizes: [number, number, number] = [602, 682, 762];

  const onName = step === "name";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    if (onName) {
      setStep("city");
      return;
    }

    setStep("loading");
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await sendUser(name.trim(), answer);
      localStorage.setItem("user", JSON.stringify({ name: name.trim(), location: answer }));
      setStep("done");
    } catch {
      setStep("city");
      setError("Something went wrong. Please try again.");
    }
  };

  useEffect(() => {
    return () => {
      setStep("name");
      setName("");
      setCity("");
      setError("");
    };
  }, []);

  return (
    <main className="flex flex-1 justify-center items-center relative overflow-hidden pb-16 md:pb-22 lg:pb-0">
      {step === "done" && <ProceedButton />}
      <SpinningDiamonds sizes={sizes} />

      {isAsking && (
        <form
          className="relative -translate-y-3 flex flex-col items-center"
          onSubmit={handleSubmit}
        >
          <p className="uppercase opacity-40 text-sm leading-6 h-6">
            {onName || city === "" ? "Click to type" : "Where are you from?"}
          </p>
          <input
            type="text"
            value={onName ? name : city}
            onChange={(e) => {
              if (onName) {
                setName(e.target.value);
              } else {
                setCity(e.target.value);
                setStep("city");
              }
            }}
            placeholder={onName ? "Introduce Yourself" : "Where are you from?"}
            className="text-[min(10.5vw,60px)] md:text-[60px] placeholder-foreground/50 text-center tracking-[-0.07em] leading-16 mt-0.5 h-16.25 border-b w-[85vw] md:w-auto field-sizing-content min-w-16 max-w-[90vw] outline-none"
          />
          <p className="absolute top-full mt-3 text-red-500 text-sm w-max max-w-[90vw] text-center">
            {error}
          </p>
        </form>
      )}
      {step === "loading" && (
        <div className="flex flex-col items-center">
          <p className="text-lg opacity-60">Processing Submission</p>

          <LoadingDots />
        </div>
      )}
      {step === "done" && (
        <div className="flex flex-col items-center gap-4">
          <p className="text-2xl">Thank You!</p>
          <p className="text-lg opacity-60">Proceed for the next step</p>
        </div>
      )}
    </main>
  );
};

export default TestingPage;
