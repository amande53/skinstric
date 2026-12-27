"use client";

import DiamondButton from "@/component/design/DiamondButton";
import DottedDiamond from "@/component/design/DottedDiamond";
import { useLandingAnimation } from "@/hooks/useLandingAnimation";

export default function Home() {
  const { container, enterTakeTest, leaveTakeTest, enterDiscover, leaveDiscover } =
    useLandingAnimation();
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
