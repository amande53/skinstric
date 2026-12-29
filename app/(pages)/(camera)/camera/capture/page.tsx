"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import CameraTips from "@/component/camera/CameraTips";
import DiamondButton from "@/component/design/DiamondButton";
import LoadingDots from "@/component/design/LoadingDots";
import { useAnalyzePhoto } from "@/hooks/useAnalyzePhoto";
import { useCamera } from "@/hooks/useCamera";
import { takePicture } from "@/lib/takePicture";

const CapturePage = () => {
  const { video, error } = useCamera();
  const { analyzePhoto, isLoading, error: sendError, clearError } = useAnalyzePhoto();
  const [photo, setPhoto] = useState<string>("");

  // Forget the photo when they leave
  useEffect(() => {
    return () => setPhoto("");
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

      {photo && (
        <Image
          src={photo}
          alt="Your photo"
          fill
          unoptimized
          className="object-cover"
        />
      )}

      {error && <p className="relative">{error}</p>}
      {sendError && <p className="relative">{sendError}</p>}

      {isLoading && (
        <div className="relative flex flex-col items-center p-6 rounded-lg shadow-lg bg-background opacity-50 text-foreground [--foreground:#1a1b1c]">
          <p className="text-xl uppercase animate-pulse">Analyzing image...</p>
          <LoadingDots />
        </div>
      )}

      {photo && !isLoading && (
        <>
          <p className="absolute top-[26.5%] text-sm leading-6 uppercase">Great shot!</p>
          <button
            type="button"
            className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
            onClick={() => {
              setPhoto("");
              clearError();
            }}
          >
            <span className="text-sm leading-4 font-semibold uppercase tracking-[-0.02em] opacity-70">
              Retake Picture
            </span>
            <Image
              src="/take-picture.svg"
              alt=""
              width={62}
              height={62}
              className="transition-transform duration-300 ease-in-out hover:scale-105"
            />
          </button>
          <div className="absolute bottom-9 right-8">
            <DiamondButton
              label="Proceed"
              direction="right"
              onClick={() => analyzePhoto(photo)}
            />
          </div>
        </>
      )}

      {!photo && (
        <button
          type="button"
          className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
          onClick={() => setPhoto(takePicture(video.current))}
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
      )}

      <CameraTips />
    </>
  );
};

export default CapturePage;
