import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import DiamondButton from "@/component/design/DiamondButton";

gsap.registerPlugin(useGSAP);

export default function ProceedButton() {
  const button = useRef<HTMLDivElement>(null);

  // Slides in from the left, then settles with a bounce
  useGSAP(() => {
    gsap
      .timeline()
      .fromTo(
        button.current,
        { x: "-200%", y: "-10%", opacity: 0 },
        { x: 0, opacity: 1, duration: 1.5, ease: "power4.out" }
      )
      .to(button.current, { y: 0, duration: 1, ease: "elastic.out(1, 0.3)" });
  });

  return (
    <div
      ref={button}
      className="opacity-0 absolute bottom-[16%] right-13 md:bottom-9 md:right-8"
    >
      <DiamondButton
        direction="right"
        label="Proceed"
        shortLabel="Proceed"
        href="/result"
      />
    </div>
  );
}
