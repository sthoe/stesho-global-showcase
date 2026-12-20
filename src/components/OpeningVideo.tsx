import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function OpeningVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setEnabled(!preference.matches);
    const handleChange = () => {
      if (preference.matches) {
        video.current?.pause();
        setPlaying(false);
        setEnabled(false);
      }
    };
    preference.addEventListener("change", handleChange);
    return () => preference.removeEventListener("change", handleChange);
  }, []);

  const toggle = () => {
    if (!enabled) {
      setEnabled(true);
    } else if (video.current?.paused) {
      void video.current.play().catch(() => setPlaying(false));
    } else {
      video.current?.pause();
    }
  };

  return <>
    {enabled && <video
      ref={video}
      data-testid="opening-video"
      aria-hidden="true"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onError={() => { setEnabled(false); setPlaying(false); }}
      className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
    />}
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "Pause background video" : "Play background video"}
      className="absolute right-6 top-3 z-10 flex items-center gap-2 border border-primary-foreground/40 bg-primary/70 px-3 py-2 font-mono text-[10px] uppercase text-primary-foreground transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-foreground md:right-10 xl:right-16"
    >
      {playing ? <Pause className="size-3" /> : <Play className="size-3" />}
      {playing ? "Pause" : "Play"}
    </button>
  </>;
}