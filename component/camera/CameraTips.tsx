const tips = ["Neutral Expression", "Frontal Pose", "Adequate Lighting"];

interface CameraTipsProps {
  className?: string; // where the tips sit on phones and tablets
}

export default function CameraTips({ className = "" }: CameraTipsProps) {
  return (
    <div
      className={`absolute left-1/2 -translate-x-1/2 max-md:w-full px-2 md:px-0 lg:bottom-10.5 flex flex-col items-center gap-4 text-xs md:text-sm leading-6 uppercase md:whitespace-nowrap ${className}`}
    >
      <p>To get better results make sure to have</p>
      <div className="flex gap-4 md:gap-8">
        {tips.map((tip) => (
          <p
            key={tip}
            className="flex items-center gap-1.5"
          >
            <span className="size-2 rotate-45 border border-current" />
            {tip}
          </p>
        ))}
      </div>
    </div>
  );
}
