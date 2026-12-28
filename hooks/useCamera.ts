"use client";
import { useRef, useEffect, useState } from "react";
import { useAnalyzePhoto } from "./useAnalyzePhoto";

export function useCamera() {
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
        document.documentElement.classList.add("camera-on");
      } catch {
        setError("We couldn't use your camera. Please allow access and try again.");
      }
    }

    startCamera();

    return () => {
      hasLeft = true;
      stopCamera();
      setError("");
      document.documentElement.classList.remove("camera-on");
    };
  }, []);

  return { video, error };
}
