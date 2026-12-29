"use client";

import { usePathname } from "next/navigation";
import DiamondButton from "../design/DiamondButton";

const forwardTo: Record<string, { label: string; shortLabel: string; href: string }> = {
  "/select": { label: "Get Summary", shortLabel: "Sum", href: "/demographics" },
  "/demographics": { label: "Home", shortLabel: "Home", href: "/" },
};

export default function ForwardButton() {
  const pathName = usePathname();
  const next = forwardTo[pathName];
  if (!next) return null;
  return (
    <div
      className={`absolute right-13 md:bottom-9 md:right-8 ${pathName === "/demographics" ? "max-md:fixed bottom-6" : "bottom-[16%]"}`}
    >
      <DiamondButton
        direction="right"
        label={next.label}
        shortLabel={next.shortLabel}
        href={next.href}
      />
    </div>
  );
}
