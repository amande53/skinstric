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

export default function BackButton() {
  const pathName = usePathname();
  // The live camera has tips at the bottom on phones, so Back sits above them
  const phoneBottom = pathName === "/camera/capture" ? "bottom-[25%]" : "bottom-[16%]";
  return (
    <div className={`absolute left-13 md:left-8 md:bottom-9 ${phoneBottom}`}>
      <DiamondButton
        direction="left"
        label="Back"
        shortLabel="Back"
        href={backTo[pathName] ?? "/"}
      />
    </div>
  );
}
