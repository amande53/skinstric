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
      <SpinningDiamonds sizes={[405, 444, 482]} />
      <Image
        src="/camera-icon.png"
        width={136}
        height={136}
        alt=""
        className="animate-pulse-grow"
      />
      <p className="absolute translate-y-22 font-semibold leading-6 uppercase tracking-[-0.02em] animate-pulse">
        Setting up camera...
      </p>

      <CameraTips />
    </>
  );
};

export default CameraPage;
