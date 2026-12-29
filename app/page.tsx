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
      className="flex flex-1 flex-col justify-center items-center relative overflow-hidden pb-16 md:pb-0"
    >
      <h1 className="opacity-0 relative font-normal lg:font-light tracking-[-0.07em] text-center text-foreground text-[48px] leading-11 md:text-[62px] md:leading-15 lg:text-[100px] lg:leading-24 xl:text-[128px] xl:leading-30">
        Sophisticated <br /> <span className="second-line inline-block">skincare</span>
      </h1>
      <p className="mt-4 text-center font-semibold text-xs/[18px] md:text-base/[24px] lg:text-sm/[24px] text-foreground/60 whitespace-nowrap lg:absolute lg:bottom-6.5 lg:left-8 lg:text-left lg:font-normal lg:uppercase lg:text-foreground">
        Skinstric developed an A.I. that creates <br />
        a highly-personalised routine tailored to <br />
        what your skin needs.
      </p>
      <div className="scale-[0.57] sm:scale-[0.77] lg:hidden">
        <DiamondButton
          href="/testing"
          direction="right"
          label="Enter Experience"
          className="text-base! font-bold! tracking-normal! text-foreground!"
        />
      </div>
      <DottedDiamond
        size={368}
        className="lg:hidden md:scale-133"
      />
      <DottedDiamond
        size={445}
        className="lg:hidden md:scale-133"
      />
      <DottedDiamond
        size={602}
        className="right-side top-1/2 -translate-y-1/2 right-0 translate-x-1/2 hidden lg:block"
      />
      <div
        onMouseEnter={enterTakeTest}
        onMouseLeave={leaveTakeTest}
        className="right-side absolute top-1/2 -translate-y-1/2 right-8 hidden lg:block"
      >
        <DiamondButton
          href="/testing"
          direction="right"
          label="Take Test"
        />
      </div>
      <DottedDiamond
        size={602}
        className="left-side top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 hidden lg:block"
      />
      <div
        onMouseEnter={enterDiscover}
        onMouseLeave={leaveDiscover}
        className="left-side absolute top-1/2 -translate-y-1/2 left-8 hidden lg:block"
      >
        <DiamondButton
          direction="left"
          label="Discover A.I."
        />
      </div>
    </main>
  );
}
