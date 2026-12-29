import DottedDiamond from "@/component/design/DottedDiamond";

interface SpinningDiamondsProps {
  sizes: [number, number, number];
  fast?: boolean; // for loading screens
}

export default function SpinningDiamonds({ sizes, fast = false }: SpinningDiamondsProps) {
  return (
    <>
      <DottedDiamond
        size={sizes[0]}
        className={`scale-60 md:scale-100 ${fast ? "animate-[spin_15s_linear_infinite]" : "animate-[spin_85s_linear_infinite]"}`}
      />
      <DottedDiamond
        size={sizes[1]}
        opacity={0.6}
        className={`scale-60 md:scale-100 rotate-5 ${fast ? "animate-[spin_10s_linear_infinite]" : "animate-[spin_70s_linear_infinite]"}`}
      />
      <DottedDiamond
        size={sizes[2]}
        opacity={0.3}
        className={`scale-60 md:scale-100 rotate-10 ${fast ? "animate-[spin_5s_linear_infinite]" : "animate-[spin_50s_linear_infinite]"}`}
      />
    </>
  );
}
