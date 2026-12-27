"use client";

import { useEffect, useRef, useState } from "react";
import ScanOption from "@/component/intro/ScanOption";
import { analyzeImage } from "@/lib/analyzeImage";
import { useRouter } from "next/navigation";
import SpinningDiamonds from "@/component/design/SpinningDiamonds";
import LoadingDots from "../../../../component/design/LoadingDots";
const ResultPage = () => {
  const fileInput = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [error, setError] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setIsLoading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = String(reader.result).split(",")[1];
      try {
        setError("");
        const analysis = await analyzeImage(base64);
        localStorage.setItem("analysis", JSON.stringify(analysis));
        router.push("/select");
      } catch {
        setError("Something went wrong. Please try another photo.");
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  }

  useEffect(() => {
    return () => {
      setIsLoading(false);
    };
  }, []);
  return (
    <main className="flex flex-1 relative overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 z-10 bg-background flex flex-col justify-center items-center">
          <SpinningDiamonds
            sizes={[405, 497, 607]}
            fast
          />
          <p className="text-base font-semibold uppercase">Preparing your analysis...</p>
          <LoadingDots />
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        ref={fileInput}
        className="hidden"
        onChange={handleFile}
      />
      <ScanOption
        label="to Scan Your Face "
        icon="/camera-icon.png"
        corner="top-right"
      />
      <ScanOption
        label="access Gallery "
        icon="/gallery-icon.png"
        corner="bottom-left"
        onClick={() => {
          fileInput.current?.click();
        }}
      />
      <p className="absolute bottom-9 left-1/2 -translate-x-1/2 text-red-500 text-sm">{error}</p>
    </main>
  );
};

export default ResultPage;
