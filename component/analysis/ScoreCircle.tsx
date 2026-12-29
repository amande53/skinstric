interface ScoreCircleProps {
  score: number; // from 0 to 1, like the API sends it
}

export default function ScoreCircle({ score }: ScoreCircleProps) {
  return (
    <div className="relative mx-auto my-6 w-4/5 max-w-96 aspect-square md:absolute md:right-4 md:bottom-6 md:m-0 md:w-[calc(100%-2rem)] md:max-h-[calc(100%-6.5rem)] flex justify-center items-center">
      <svg
        viewBox="0 0 384 384"
        className="absolute inset-0 -rotate-90 size-full"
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
