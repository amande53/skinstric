"use client";

import { useRef, useState } from "react";
import ScanOption from "@/component/intro/ScanOption";
import SpinningDiamonds from "@/component/design/SpinningDiamonds";
import LoadingDots from "@/component/design/LoadingDots";
import { useAnalyzePhoto } from "@/hooks/useAnalyzePhoto";
import CameraPopup from "@/component/intro/CameraPopup";

const ResultPage = () => {
  const fileInput = useRef<HTMLInputElement>(null);
  const { analyzePhoto, isLoading, error } = useAnalyzePhoto();
  const [isAsking, setIsAsking] = useState<boolean>(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    const reader = new FileReader();
    reader.onload = () => analyzePhoto(String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <main className="flex flex-col flex-1 relative overflow-hidden pt-[16dvh] pb-[26dvh] md:flex-row md:p-0">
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
        onClick={() => {
          setIsAsking(true);
        }}
      />
      <ScanOption
        label="access Gallery "
        icon="/gallery-icon.png"
        corner="bottom-left"
        onClick={() => {
          fileInput.current?.click();
        }}
        isFaded={isAsking}
      />
      {isAsking && <CameraPopup onClose={() => setIsAsking(false)} />}
      <p className="absolute bottom-6 md:bottom-9 left-1/2 -translate-x-1/2 w-max max-w-[90vw] text-center text-red-500 text-sm">{error}</p>
    </main>
  );
};

export default ResultPage;
