"use client";

import { useRef, useState } from "react";
import ScanOption from "../../../../component/ScanOption";
import { analyzeImage } from "../../../../lib/analyzeImage";
import { useRouter } from "next/navigation";
const ResultPage = () => {
  const fileInput = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [error, setError] = useState<string>("");

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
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
      }
    };
    reader.readAsDataURL(file);
  }
  return (
    <main className="flex flex-1 relative overflow-hidden">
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
