"use client";

import React, { useEffect, useRef } from "react";

export default function HeroVideoShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(true);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const syncPlayback = () => {
      if (!inViewRef.current || document.hidden) {
        if (!video.paused) video.pause();
        return;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    };

    syncPlayback();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibilityChange = () => {
      syncPlayback();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[600px] lg:max-w-none aspect-4/3 rounded-3xl bg-white border border-slate-200/80 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)] overflow-hidden"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        controls={false}
        preload="auto"
        poster="/videos/hero-motion-poster.webp"
        width={1200}
        height={900}
        onEnded={(e) => {
          const v = e.currentTarget;
          v.currentTime = 0;
          v.play().catch(() => {});
        }}
        aria-label="วิดีโอตัวอย่างผลงานและโครงสร้างเว็บไซต์ KIMX Web Agency"
        className="block w-full h-full object-cover pointer-events-none select-none"
      >
        <source src="/videos/hero-motion-hd.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
