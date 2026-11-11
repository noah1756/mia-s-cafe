import { useEffect, useRef } from "react";
import placeholder from "@/assets/mias-video-placeholder.jpg.asset.json";

/** Full-bleed looping video (muted, inline — required for phone autoplay) with the water photo as placeholder. */
export function HeroMedia({ src }: { src: string | null }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    const tryPlay = () => {
      void video.play().catch(() => {});
    };
    tryPlay();
    // Some phones (e.g. Low Power Mode) block autoplay until the first touch.
    window.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    document.addEventListener("visibilitychange", tryPlay);
    return () => {
      window.removeEventListener("touchstart", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
    };
  }, [src]);

  if (!src) {
    return (
      <img
        src={placeholder.url}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }

  return (
    <video
      key={src}
      ref={ref}
      src={src}
      poster={placeholder.url}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
    />
  );
}
