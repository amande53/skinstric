import SpinningDiamonds from "../design/SpinningDiamonds";
import Image from "next/image";
interface ScanOptionProps {
  label: string;
  icon: string;
  corner: "top-right" | "bottom-left";
  onClick?: () => void;
  isFaded?: boolean;
}

export default function ScanOption({ label, icon, corner, onClick, isFaded }: ScanOptionProps) {
  const sizes: [number, number, number] = [405, 444, 482];
  const isTop = "top-right" === corner;

  return (
    <div
      className={`flex flex-1 justify-center items-center relative transition-opacity duration-300 ${isFaded ? "opacity-50" : ""}`}
    >
      <SpinningDiamonds sizes={sizes} />
      <div className="relative">
        <button
          type="button"
          className="block cursor-pointer transition-transform duration-700 ease-in-out hover:scale-108"
          aria-label={`Allow A.I. ${label}`}
          onClick={onClick}
        >
          <Image
            src={icon}
            alt=""
            width={136}
            height={136}
            className="size-25 md:size-34"
          />
        </button>
        <Image
          src="/scan-line.svg"
          alt=""
          width={66}
          height={59}
          className={`hidden md:block absolute max-w-none ${isTop ? "left-27 -top-7.5" : "right-27 -bottom-7.5 rotate-180"}`}
        />
        <p
          className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 text-xs md:mt-0 md:translate-x-0 md:text-sm uppercase whitespace-nowrap leading-6 ${isTop ? "md:left-45 md:-top-12" : "text-right md:top-auto md:left-auto md:right-45 md:-bottom-16"}`}
        >
          Allow A.I. <br /> {label}
        </p>
      </div>
    </div>
  );
}
