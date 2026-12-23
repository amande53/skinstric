"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import DiamondButton from "@/component/DiamondButton";

gsap.registerPlugin(useGSAP);
export default function Home() {
  const container = useRef<HTMLElement>(null);
  const rightTimeline = useRef<gsap.core.Timeline | null>(null);
  const leftTimeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      // Hovering Take Test: left side fades, headline slides left
      const right = gsap.timeline({ paused: true, defaults: { duration: 0.7 } });
      right.fromTo(".left-side", { autoAlpha: 1 }, { autoAlpha: 0 });
      right.fromTo("h1", { x: 0 }, { x: (i, el) => 32 - el.offsetLeft }, "<");
      right.fromTo(".second-line", { x: 0 }, { x: (i, el) => -el.offsetLeft }, "<");
      right.fromTo(".extra-right", { opacity: 0 }, { opacity: 1, stagger: 0.1 }, "<");
      rightTimeline.current = right;

      // Hovering Discover A.I.: the mirror image
      const spaceAfter = (el: HTMLElement) =>
        el.parentElement!.clientWidth - el.offsetLeft - el.offsetWidth;

      const left = gsap.timeline({ paused: true, defaults: { duration: 0.7 } });
      left.fromTo(".right-side", { autoAlpha: 1 }, { autoAlpha: 0 });
      left.fromTo("h1", { x: 0 }, { x: (i, el) => spaceAfter(el) - 32 }, "<");
      left.fromTo(".second-line", { x: 0 }, { x: (i, el) => spaceAfter(el) }, "<");
      left.fromTo(".extra-left", { opacity: 0 }, { opacity: 1, stagger: 0.1 }, "<");
      leftTimeline.current = left;
    },
    { scope: container }
  );
  return (
    <main
      ref={container}
      className="flex flex-1 justify-center items-center relative overflow-hidden"
    >
      <h1 className="relative text-[128px] font-light leading-30 tracking-[-0.07em] text-center text-[#1a1b1c]">
        Sophisticated <br /> <span className="second-line inline-block">skincare</span>
      </h1>
      <p className="uppercase absolute font-normal text-sm/[24px] bottom-6 left-8 w-79">
        Skinstric developed an A.I. that creates a highly-personalised routine tailored to what your
        skin needs.
      </p>
      <div className="right-side absolute border-2 border-dotted border-[#a0a4ab] size-[426px] rotate-45 top-1/2 -translate-y-1/2 right-0 translate-x-1/2 pointer-events-none" />
      <div className="extra-right opacity-0 absolute border-2 border-dotted border-[#a0a4ab]/70 size-[482px] rotate-45 top-1/2 -translate-y-1/2 right-0 translate-x-1/2 pointer-events-none" />
      <div className="extra-right opacity-0 absolute border-2 border-dotted border-[#a0a4ab]/50 size-[539px] rotate-45 top-1/2 -translate-y-1/2 right-0 translate-x-1/2 pointer-events-none" />
      <div
        onMouseEnter={() => rightTimeline.current?.play()}
        onMouseLeave={() => rightTimeline.current?.reverse()}
        className="right-side absolute top-1/2 -translate-y-1/2 right-8"
      >
        <DiamondButton
          href="/testing"
          direction="right"
          label="Take Test"
        />
      </div>
      <div className="left-side absolute border-2 border-dotted border-[#a0a4ab] size-[426px] rotate-45 top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 pointer-events-none" />
      <div className="extra-left opacity-0 absolute border-2 border-dotted border-[#a0a4ab]/70 size-[482px] rotate-45 top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 pointer-events-none" />
      <div className="extra-left opacity-0 absolute border-2 border-dotted border-[#a0a4ab]/50 size-[539px] rotate-45 top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 pointer-events-none" />
      <div
        onMouseEnter={() => leftTimeline.current?.play()}
        onMouseLeave={() => leftTimeline.current?.reverse()}
        className="left-side absolute top-1/2 -translate-y-1/2 left-8"
      >
        <DiamondButton
          direction="left"
          label="Discover A.I."
        />
      </div>
    </main>
  );
}
