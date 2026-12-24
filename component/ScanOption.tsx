import SpinningDiamonds from "./design/SpinningDiamonds";
import Image from "next/image";
interface ScanOptionProps {
  label: string;
  icon: string;
}

export default function ScanOption({ label, icon }: ScanOptionProps) {
  const sizes: [number, number, number] = [405, 444, 482];
  return (
    <div className="flex flex-1 justify-center items-center relative">
      <SpinningDiamonds sizes={sizes} />
      <Image
        src={icon}
        alt=""
        width={136}
        height={136}
      />
      <p>{label}</p>
    </div>
  );
}
