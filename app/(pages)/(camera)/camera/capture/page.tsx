"use client";
import { useCamera } from "@/hooks/useCamera";
import Image from "next/image";
import CameraTips from "@/component/camera/CameraTips";

const CapturePage = () => {
  const { video, error } = useCamera();
  return (
    <>
      <video
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
        ref={video}
      ></video>
      {error && <p className="relative">{error}</p>}
      <button
        type="button"
        className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
      >
        <span className="text-sm leading-4 font-semibold uppercase tracking-[-0.02em] opacity-70">
          Take Picture
        </span>
        <Image
          src="/take-picture.svg"
          alt=""
          width={62}
          height={62}
          className="transition-transform duration-300 ease-in-out hover:scale-105"
        />
      </button>
      <CameraTips />
    </>
  );
};

export default CapturePage;
