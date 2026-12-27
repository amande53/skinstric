"use client";
import { useRef, useEffect } from "react";

const CapturePage = () => {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    let stream: MediaStream | null = null;
    let hasLeft = false;

    const stopCamera = () => stream?.getTracks().forEach((track) => track.stop());

    async function startCamera() {
      stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (hasLeft) return stopCamera();
      if (video.current) video.current.srcObject = stream;
    }

    startCamera();

    return () => {
      hasLeft = true;
      stopCamera();
    };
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
