"use client";

import { useRef, useState } from "react";
import ScanOption from "@/component/intro/ScanOption";
import SpinningDiamonds from "@/component/design/SpinningDiamonds";
import LoadingDots from "@/component/design/LoadingDots";
import { useAnalyzePhoto } from "@/hooks/useAnalyzePhoto";
import CameraPopup from "@/component/intro/CameraPopup";
import Image from "next/image";

const ResultPage = () => {
  const fileInput = useRef<HTMLInputElement>(null);
  const { analyzePhoto, isLoading } = useAnalyzePhoto();
  const [isAsking, setIsAsking] = useState<boolean>(false);
  const [photo, setPhoto] = useState<string>("");

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    const reader = new FileReader();
    reader.onload = () => {
      const picked = String(reader.result);
      setPhoto(picked);
      analyzePhoto(picked);
    };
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
          <div className="absolute top-21.5 right-8">
            <p className="mb-2 text-xs md:text-sm">Preview</p>
            <Image
              src={photo}
              alt="your photo"
              width={128}
              height={128}
              unoptimized
              className="size-24 md:size-32 object-cover border border-foreground/20"
            />
          </div>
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
    </main>
  );
};

export default ResultPage;
