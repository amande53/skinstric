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

  function retake() {
    setPhoto("");
    clearError();
  }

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
            className="hidden lg:flex absolute right-8 top-1/2 -translate-y-1/2 items-center gap-4"
            onClick={retake}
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
          <div className="hidden lg:block absolute bottom-9 right-8">
            <DiamondButton
              label="Proceed"
              direction="right"
              onClick={() => analyzePhoto(photo)}
            />
          </div>

          {/* Phones and tablets get two buttons side by side instead */}
          <div className="lg:hidden absolute bottom-[16.5%] md:bottom-[7%] flex flex-col items-center gap-5">
            <p className="text-lg leading-7 font-semibold">Preview</p>
            <div className="flex gap-6 text-sm leading-5">
              <button
                type="button"
                className="px-4 py-2 bg-surface-hover text-[#1a1b1c] shadow-md"
                onClick={retake}
              >
                Retake
              </button>
              <button
                type="button"
                className="px-6 py-2 bg-[#1a1b1c] text-background shadow-md"
                onClick={() => analyzePhoto(photo)}
              >
                Use This Photo
              </button>
            </div>
          </div>
        </>
      )}

      {!photo && (
        <button
          type="button"
          aria-label="Take Picture"
          className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
          onClick={() => setPhoto(takePicture(video.current))}
        >
          <span className="hidden md:inline text-sm leading-4 font-semibold uppercase tracking-[-0.02em] opacity-70">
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

      <CameraTips className={`bottom-[9%] md:bottom-[16%] ${photo ? "max-lg:hidden" : ""}`} />
    </>
  );
};

export default CapturePage;
