import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

export function useLandingAnimation() {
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

  return { container, enterTakeTest, leaveTakeTest, enterDiscover, leaveDiscover };
}
