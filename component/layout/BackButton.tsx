"use client";

import { usePathname } from "next/navigation";
import DiamondButton from "../design/DiamondButton";

const backTo: Record<string, string> = {
  "/testing": "/",
  "/result": "/testing",
  "/select": "/result",
  "/demographics": "/select",
  "/camera": "/result",
  "/camera/capture": "/result",
};

// Where Back sits on phones, for the pages that need something different
const phoneSpots: Record<string, string> = {
  "/camera/capture": "bottom-[25%]", // above the camera tips
  "/demographics": "max-md:fixed bottom-6", // stays on screen while the page scrolls
};

export default function BackButton() {
  const pathName = usePathname();
  const phoneSpot = phoneSpots[pathName] ?? "bottom-[16%]";
  return (
    <div className={`absolute left-13 md:left-8 md:bottom-9 ${phoneSpot}`}>
      <DiamondButton
        direction="left"
        label="Back"
        shortLabel="Back"
        href={backTo[pathName] ?? "/"}
      />
    </div>
  );
}
