"use client";
import { useRef, useEffect, useState } from "react";

const CapturePage = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string>("");
  useEffect(() => {
    let stream: MediaStream | null = null;
    let hasLeft = false;

    const stopCamera = () => stream?.getTracks().forEach((track) => track.stop());

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (hasLeft) return stopCamera();
        if (video.current) video.current.srcObject = stream;
      } catch {
        setError("We couldn't use your camera. Please allow access and try again.");
      }
    }

    startCamera();

    return () => {
      hasLeft = true;
      stopCamera();
      setError("");
    };
  }, []);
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
