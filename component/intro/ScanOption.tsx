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
          />
        </button>
        <Image
          src="/scan-line.svg"
          alt=""
          width={66}
          height={59}
          className={`absolute max-w-none ${isTop ? "left-27 -top-7.5" : "right-27 -bottom-7.5 rotate-180"}`}
        />
        <p
          className={`absolute text-sm uppercase whitespace-nowrap leading-6 ${isTop ? "left-45  -top-12 " : "right-45 -bottom-16 text-right"}`}
        >
          Allow A.I. <br /> {label}
        </p>
      </div>
    </div>
  );
}
