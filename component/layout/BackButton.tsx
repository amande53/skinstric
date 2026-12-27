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
  return (
    <div className="absolute bottom-9 left-8">
      <DiamondButton
        direction="left"
        label="Back"
        href={backTo[pathName] ?? "/"}
      />
    </div>
  );
}
