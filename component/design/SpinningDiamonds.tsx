import DottedDiamond from '@/component/design/DottedDiamond'

interface SpinningDiamondsProps {
  sizes: [number, number, number];
}

export default function SpinningDiamonds({sizes}: SpinningDiamondsProps) {
  return (
    <>
 <DottedDiamond
        size={sizes[0]}
        className="animate-[spin_85s_linear_infinite]"
      />
      <DottedDiamond
        size={sizes[1]}
        opacity={0.6}
        className="rotate-5 animate-[spin_70s_linear_infinite]"
      />
      <DottedDiamond
        size={sizes[2]}
        opacity={0.3}
        className="rotate-10 animate-[spin_50s_linear_infinite]"
      />
    </>
  );
}
