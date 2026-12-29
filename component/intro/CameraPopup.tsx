import Link from "next/link";

interface CameraPopupProps {
  onClose: () => void;
}

export default function CameraPopup({ onClose }: CameraPopupProps) {
  return (
    <div
      role="dialog"
      aria-label="Camera access"
      className="absolute left-1/2 -translate-x-1/2 top-[24%] w-88 max-w-[90vw] h-30 md:h-34 md:left-1/4 md:translate-x-0 md:top-1/2 md:ml-28 md:-mt-9.5 md:max-w-none z-10 flex flex-col justify-between bg-foreground text-background"
    >
      <p className="px-4 pt-4 font-semibold leading-6 uppercase tracking-[-0.02em]">
        Allow A.I. to access your camera
      </p>
      <div className="flex justify-end gap-8 px-4 py-3 border-t border-background text-sm leading-4 uppercase">
        <button
          type="button"
          className="uppercase opacity-60 hover:opacity-40"
          onClick={onClose}
        >
          Deny
        </button>
        <Link
          href="/camera"
          className="font-semibold hover:opacity-80"
          onClick={onClose}
        >
          Allow
        </Link>
      </div>
    </div>
  );
}
