"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const tips = ["Neutral Expression", "Frontal Pose", "Adequate Lighting"];

export default function CameraTips() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/camera/capture"), 2000);
    return () => clearTimeout(timer);
  }, [router]);
  return (
    <div className="absolute bottom-10.5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-sm leading-6 uppercase whitespace-nowrap">
      <p>To get better results make sure to have</p>
      <div className="flex gap-8">
        {tips.map((tip) => (
          <p
            key={tip}
            className="flex items-center gap-1.5"
          >
            <span className="size-2 rotate-45 border border-current" />
            {tip}
          </p>
        ))}
      </div>
    </div>
  );
}
