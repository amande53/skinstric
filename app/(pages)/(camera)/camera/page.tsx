"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import CameraTips from "../../../../component/camera/CameraTips";
import SpinningDiamonds from "../../../../component/design/SpinningDiamonds";
import Image from "next/image";

const CameraPage = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/camera/capture"), 2000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      {/* On phones and tablets this box is shorter, so everything sits higher up */}
      <div className="absolute inset-0 bottom-[26%] md:bottom-[6%] lg:bottom-0 flex justify-center items-center">
        <SpinningDiamonds sizes={[405, 444, 482]} />
        <Image
          src="/camera-icon.png"
          width={136}
          height={136}
          alt=""
          className="size-25 md:size-34 animate-pulse-grow"
        />
        <p className="absolute translate-y-22 text-sm md:text-base font-semibold leading-6 uppercase tracking-[-0.02em] animate-pulse">
          Setting up camera...
        </p>
      </div>

      <CameraTips className="top-[51%] md:top-[70%] lg:top-auto" />
    </>
  );
};

export default CameraPage;
