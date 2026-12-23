"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import DiamondButton from "@/component/DiamondButton";

gsap.registerPlugin(useGSAP);
export default function Home() {
  const container = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ paused: true });
      tl.to(".left-side", { autoAlpha: 0, duration: 0.7 });
      timeline.current = tl;
    },
    { scope: container }
  );
  return (
    <main
      ref={container}
      className="flex flex-1 justify-center items-center relative overflow-hidden"
    >
      <h1 className="text-[128px] font-light leading-30 tracking-[-0.07em] text-center text-[#1a1b1c]">
        Sophisticated <br /> skincare
      </h1>
      <p className="uppercase absolute font-normal text-sm/[24px] bottom-6 left-8 w-79">
        Skinstric developed an A.I. that creates a highly-personalised routine tailored to what your
        skin needs.
      </p>
      <div
        onMouseEnter={() => timeline.current?.play()}
        onMouseLeave={() => timeline.current?.reverse()}
        className="right-side absolute border-2 border-dotted border-[#a0a4ab] size-[426px] rotate-45 top-1/2 -translate-y-1/2 right-0 translate-x-1/2 pointer-events-none"
      />
      <div
        onMouseEnter={() => timeline.current?.play()}
        onMouseLeave={() => timeline.current?.reverse()}
        className="right-side absolute top-1/2 -translate-y-1/2 right-8"
      >
        <DiamondButton
          href="/testing"
          direction="right"
          label="Take Test"
        />
      </div>
      <div className="left-side absolute border-2 border-dotted border-[#a0a4ab]/60 size-[426px] rotate-45 top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 pointer-events-none" />
      <div className="left-side absolute top-1/2 -translate-y-1/2 left-8">
        <DiamondButton
          direction="left"
          label="Discover A.I."
        />
      </div>
    </main>
  );
}
