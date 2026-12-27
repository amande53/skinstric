"use client";
import { useCamera } from "@/hooks/useCamera";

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
    </>
  );
};

export default CapturePage;
