"use client";

import { useRef } from "react";
import ScanOption from "../../../../component/ScanOption";
const ResultPage = () => {
  const fileInput = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = String(reader.result).split(",")[1];
      console.log(base64.slice(0, 50));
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
    </main>
  );
};

export default ResultPage;
