"use client";
import { useRef, useEffect } from "react";

const CapturePage = () => {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    async function startCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (video.current) video.current.srcObject = stream;
    }
    startCamera();
  }, []);
  return (
    <video
      autoPlay
      playsInline
      muted
      className="absolute inset-0 w-full h-full object-cover"
      ref={video}
    ></video>
  );
};

export default CapturePage;
