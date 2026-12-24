"use client";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import DiamondButton from "@/component/DiamondButton";
import DottedDiamond from "@/component/DottedDiamond";

gsap.registerPlugin(useGSAP);

const TestingPage = () => {
  const [name, setName] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [step, setStep] = useState<"name" | "city" | "loading" | "done">("name");
  const [error, setError] = useState<string>("");
  const container = useRef<HTMLElement>(null);
  const isAsking = step === "name" || step === "city";

  // When Proceed appears, it slides in from the left, then settles with a bounce
  useGSAP(
    () => {
      if (step !== "done") return;
      gsap
        .timeline()
        .fromTo(
          ".proceed",
          { x: "-200%", y: "-10%", opacity: 0 },
          { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" }
        )
        .to(".proceed", { y: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
    },
    { scope: container, dependencies: [step] }
  );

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
      const response = await fetch(
        "https://us-central1-api-skinstric-ai.cloudfunctions.net/skinstricPhaseOne",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim(), location: answer }),
        }
      );
      if (!response.ok) throw new Error("Request failed");
      console.log(await response.json());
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
    <main
      ref={container}
      className="flex flex-1 justify-center items-center relative overflow-hidden"
    >
      <h1 className="absolute top-21.5 left-8 uppercase font-semibold text-base leading-6 tracking-[-2%]">
        To start analysis
      </h1>
      <div className="absolute bottom-9 left-8">
        <DiamondButton
          direction="left"
          label="Back"
          href="/"
        />
      </div>
      {step === "done" && (
        <div className="proceed opacity-0 absolute bottom-9 right-8">
          <DiamondButton
            direction="right"
            label="Proceed"
            href="/result"
          />
        </div>
      )}
      <DottedDiamond
        size={602}
        className="animate-[spin_85s_linear_infinite]"
      />
      <DottedDiamond
        size={682}
        opacity={0.6}
        className="rotate-5 animate-[spin_70s_linear_infinite]"
      />
      <DottedDiamond
        size={762}
        opacity={0.3}
        className="rotate-10 animate-[spin_50s_linear_infinite]"
      />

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
            className="text-[60px] placeholder-[#1a1b1c]/50 text-center tracking-[-0.07em] leading-16 mt-0.5 h-16.25 border-b field-sizing-content min-w-16 max-w-[90vw] outline-none"
          />
          <p className="absolute top-full mt-3 text-red-500 text-sm whitespace-nowrap">{error}</p>
        </form>
      )}
      {step === "loading" && (
        <div className="flex flex-col items-center">
          <p className="text-lg opacity-60">Processing Submission</p>
          <div className="flex gap-4 py-8">
            <div className="size-2 rounded-full bg-[#1a1b1c] opacity-30 animate-[bounce_1s_infinite_0ms]" />
            <div className="size-2 rounded-full bg-[#1a1b1c] opacity-30 animate-[bounce_1s_infinite_250ms]" />
            <div className="size-2 rounded-full bg-[#1a1b1c] opacity-30 animate-[bounce_1s_infinite_500ms]" />
          </div>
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
