interface DottedDiamondProps {
  size: number; // corner to corner, in pixels
  opacity?: number;
  className?: string;
}

// CSS dotted borders can't change how far apart the dots are, so this draws them:
// round dots 2px wide, 8px apart, like the Figma design.
export default function DottedDiamond({ size, opacity = 1, className = "" }: DottedDiamondProps) {
  const half = size / 2;

  return (
    <svg
      width={size}
      height={size}
      aria-hidden="true"
      className={`absolute max-w-none overflow-visible pointer-events-none ${className}`}
    >
      <path
        d={`M${half} 0 L${size} ${half} L${half} ${size} L0 ${half} Z`}
        fill="none"
        stroke="#a0a4ab"
        strokeOpacity={opacity}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray="0 8"
      />
    </svg>
  );
}
