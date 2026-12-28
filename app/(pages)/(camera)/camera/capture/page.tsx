"use client";
import { useCamera } from "@/hooks/useCamera";
import Image from "next/image";
import CameraTips from "@/component/camera/CameraTips";
import { takePicture } from "@/lib/takePicture";
import { useEffect, useState } from "react";
import DiamondButton from "../../../../../component/design/DiamondButton";

const CapturePage = () => {
  const { video, error } = useCamera();
  const [photo, setPhoto] = useState<string>("");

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
      {photo ? (
        <>
          <p className="absolute top-[26.5%] text-sm leading-6 uppercase">Great shot!</p>
          <button
            type="button"
            className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
            onClick={() => {
              setPhoto("");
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
              onClick={() => {}}
            />
          </div>
        </>
      ) : (
        <button
          type="button"
          className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-4"
          onClick={() => {
            setPhoto(takePicture(video.current));
          }}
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
