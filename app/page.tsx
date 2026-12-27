"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import DiamondButton from "@/component/design/DiamondButton";
import DottedDiamond from "@/component/design/DottedDiamond";

gsap.registerPlugin(useGSAP);
export default function Home() {
  const container = useRef<HTMLElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      // When the page loads, only the headline fades in
      gsap.to("h1", { opacity: 1, duration: 1.5, ease: "power2.inOut" });
    },
    { scope: container }
  );

  // The two kinds of hover moves. overwrite: true means "drop whatever you were doing"
  const fade = (duration: number) => ({ duration, ease: "power2.inOut", overwrite: true });
  const slide = (delay: number) => ({
    duration: 0.7,
    delay,
    ease: "power2.inOut",
    overwrite: true,
  });

  // The headline slides 320px, or stops 32px from the edge on smaller screens
  const slideLeft = (i: number, el: HTMLElement) => Math.max(-320, 32 - el.offsetLeft);
  const slideRight = (i: number, el: HTMLElement) => Math.min(320, el.offsetLeft - 32);

  // Take Test: left side fades out, headline slides left
  const enterTakeTest = contextSafe(() => {
    gsap.to(".left-side", { autoAlpha: 0, ...fade(0.4) });
    gsap.to("h1", { x: slideLeft, opacity: 1, ...slide(0.1) });
    gsap.to(".second-line", { x: (i, el) => -el.offsetLeft, ...slide(0.1) });
  });
  const leaveTakeTest = contextSafe(() => {
    gsap.to(".left-side", { autoAlpha: 1, ...fade(0.4) });
    gsap.to("h1", { x: 0, opacity: 1, ...slide(0.1) });
    gsap.to(".second-line", { x: 0, ...slide(0.01) });
  });

  // Discover A.I.: the mirror image
  const enterDiscover = contextSafe(() => {
    gsap.to(".right-side", { autoAlpha: 0, ...fade(0.3) });
    gsap.to("h1", { x: slideRight, opacity: 1, ...slide(0.1) });
    gsap.to(".second-line", { x: (i, el) => el.offsetLeft, ...slide(0.01) });
  });
  const leaveDiscover = contextSafe(() => {
    gsap.to(".right-side", { autoAlpha: 1, ...fade(0.3) });
    gsap.to("h1", { x: 0, opacity: 1, ...slide(0.01) });
    gsap.to(".second-line", { x: 0, ...slide(0.01) });
  });

  return (
    <main
      ref={container}
      className="flex flex-1 justify-center items-center relative overflow-hidden"
    >
      <h1 className="opacity-0 relative text-[128px] font-light leading-30 tracking-[-0.07em] text-center text-foreground">
        Sophisticated <br /> <span className="second-line inline-block">skincare</span>
      </h1>
      <p className="uppercase absolute font-normal text-sm/[24px] bottom-6.5 left-8 whitespace-nowrap">
        Skinstric developed an A.I. that creates <br />
        a highly-personalised routine tailored to <br />
        what your skin needs.
      </p>
      <DottedDiamond
        size={602}
        className="right-side top-1/2 -translate-y-1/2 right-0 translate-x-1/2"
      />
      <div
        onMouseEnter={enterTakeTest}
        onMouseLeave={leaveTakeTest}
        className="right-side absolute top-1/2 -translate-y-1/2 right-8"
      >
        <DiamondButton
          href="/testing"
          direction="right"
          label="Take Test"
        />
      </div>
      <DottedDiamond
        size={602}
        className="left-side top-1/2 -translate-y-1/2 left-0 -translate-x-1/2"
      />
      <div
        onMouseEnter={enterDiscover}
        onMouseLeave={leaveDiscover}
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
