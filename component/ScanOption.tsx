import SpinningDiamonds from "./design/SpinningDiamonds";

interface ScanOptionProps {
  label: string;
}

export default function ScanOption({ label }: ScanOptionProps) {
  const sizes: [number, number, number] = [405, 444, 482];
  return (
    <div className="flex flex-1 justify-center items-center relative">
      <SpinningDiamonds sizes={sizes} />
      <p>{label}</p>
    </div>
  );
}
