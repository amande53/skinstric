"use client";

import { usePathname } from "next/navigation";
import DiamondButton from "../design/DiamondButton";

const forwardTo: Record<string, { label: string; href: string }> = {
  "/select": { label: "Get Summary", href: "/demographics" },
  "/demographics": { label: "Home", href: "/" },
};

export default function ForwardButton() {
  const pathName = usePathname();
  const next = forwardTo[pathName];
  if (!next) return null;
  return (
    <div className="absolute bottom-9 right-8">
      <DiamondButton
        direction="right"
        label={next.label}
        href={next.href}
      />
    </div>
  );
}
