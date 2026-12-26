interface ScoreCircleProps {
  score: number; // from 0 to 1, like the API sends it
}

export default function ScoreCircle({ score }: ScoreCircleProps) {
  return (
    <div className="absolute right-4 bottom-6 size-96 flex justify-center items-center">
      <svg
        viewBox="0 0 384 384"
        className="absolute inset-0 -rotate-90"
        fill="none"
        strokeWidth={3}
        aria-hidden="true"
      >
        <circle
          cx={192}
          cy={192}
          r={190}
          stroke="#c1c2c3"
        />
        {/* pathLength={1} makes the whole ring count as 1, so the offset hides the unfilled part */}
        <circle
          cx={192}
          cy={192}
          r={190}
          stroke="#1a1b1c"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - score}
          className="transition-all duration-800 ease-[ease]"
        />
      </svg>
      <p className="text-[40px] leading-10 tracking-[-0.05em]">
        {Math.round(score * 100)}
        <span className="text-2xl align-super">%</span>
      </p>
    </div>
  );
}
