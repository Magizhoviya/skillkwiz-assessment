"use client";

import { useRef, useState } from "react";
import { Play, AlertCircle } from "lucide-react";

interface VideoPlayerProps {
  src?: string;
  title?: string;
  thumbnailTimeSec?: number;
  className?: string;
}

export default function VideoPlayer({
  src = "/images/aboutpage/about_video.mp4",
  title = "SkillKwiz Overview Video",
  thumbnailTimeSec = 6.2,
  className = "",
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      // Seek to beginning once the user hits play from the preview frame
      if (video.currentTime > 0 && !isPlaying) {
        video.currentTime = 0;
      }
      setIsPlaying(true);
      await video.play();
    } catch {
      setIsPlaying(false);
      setHasError(true);
    }
  };

  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden bg-[#042578] shadow-lg ${className}`}
    >
      {hasError ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
          <AlertCircle className="w-10 h-10 text-[#f6c648] mb-3" />
          <p className="text-base font-semibold mb-1">
            Unable to play video inline
          </p>
          <p className="text-sm text-white/80 mb-4">
            You can open or download the video file directly.
          </p>
          <a
            href={src}
            className="px-5 py-2 rounded-full bg-[#f73e5d] text-white text-sm font-semibold hover:bg-[#e12d4b] transition-colors"
            download
          >
            Open Video File
          </a>
        </div>
      ) : (
        <>
          <video
            ref={videoRef}
            className="w-full h-full object-contain bg-black"
            controls={isPlaying}
            playsInline
            preload="metadata"
            aria-label={title}
            onPause={() => {
              if (videoRef.current && videoRef.current.ended) {
                setIsPlaying(false);
              }
            }}
            onEnded={() => setIsPlaying(false)}
            onError={() => setHasError(true)}
          >
            <source src={`${src}#t=${thumbnailTimeSec}`} type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label={`Play ${title}`}
              className="group absolute inset-0 flex flex-col items-center justify-center bg-black/25 hover:bg-black/35 transition-colors focus-visible:outline-offset-[-4px]"
            >
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00418d] border-4 border-white shadow-xl flex items-center justify-center group-hover:scale-105 group-hover:bg-[#f73e5d] transition-all">
                <Play className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white ml-1" />
              </span>
              <span className="mt-3 px-3.5 py-1 rounded-full bg-[#042578]/85 text-white text-xs sm:text-sm font-medium shadow">
                {title}
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
