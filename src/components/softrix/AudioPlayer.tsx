import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function AudioPlayer({ src, tone = "default", className }: { src: string; tone?: "default" | "ink"; className?: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    setPlaying(false);
    setTime(0);
    const onMeta = () => {
      // Recorded webm files report Infinity until scanned; seek far to force a real duration.
      if (a.duration === Infinity) {
        const fix = () => {
          a.removeEventListener("timeupdate", fix);
          setDuration(a.duration);
          a.currentTime = 0;
        };
        a.addEventListener("timeupdate", fix);
        a.currentTime = 1e101;
      } else setDuration(a.duration);
    };
    const onTime = () => Number.isFinite(a.duration) && a.currentTime <= a.duration && setTime(a.currentTime);
    const onEnd = () => setPlaying(false);
    const onDur = () => Number.isFinite(a.duration) && setDuration(a.duration);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("durationchange", onDur);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("durationchange", onDur);
      a.removeEventListener("ended", onEnd);
    };
  }, [src]);

  useEffect(() => {
    if (ref.current) {
      ref.current.volume = volume;
      ref.current.muted = muted;
    }
  }, [volume, muted]);

  const toggle = async () => {
    const a = ref.current;
    if (!a) return;
    if (a.paused) {
      await a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  };

  const pct = duration ? (time / duration) * 100 : 0;
  const ink = tone === "ink";

  return (
    <div
      className={cn(
        "flex items-center gap-4 rounded-2xl border p-3 pr-5",
        ink ? "border-ink-border bg-ink-card/70 text-ink-foreground" : "border-border bg-card shadow-soft",
        className,
      )}
    >
      <audio ref={ref} src={src} preload="metadata" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause" : "Play"}
        className={cn(
          "grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95",
          ink ? "bg-mist text-abyss" : "bg-primary text-primary-foreground",
        )}
      >
        {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-0.5" />}
      </button>
      <div className="min-w-0 flex-1">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.01}
          value={time}
          aria-label="Seek"
          onChange={(e) => {
            const v = Number(e.target.value);
            if (ref.current) ref.current.currentTime = v;
            setTime(v);
          }}
          className={cn("h-1.5 w-full cursor-pointer appearance-none rounded-full", ink ? "accent-mist" : "accent-teal")}
          style={{
            background: `linear-gradient(to right, var(${ink ? "--mist" : "--teal"}) ${pct}%, var(${ink ? "--ink-border" : "--border"}) ${pct}%)`,
          }}
        />
        <div className={cn("mt-1.5 flex justify-between font-mono text-[11px]", ink ? "text-ink-muted" : "text-muted-foreground")}>
          <span>{formatTime(time)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      <div className="hidden items-center gap-2 sm:flex">
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute" : "Mute"}
          className={ink ? "text-ink-muted hover:text-ink-foreground" : "text-muted-foreground hover:text-foreground"}
        >
          {muted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={muted ? 0 : volume}
          aria-label="Volume"
          onChange={(e) => {
            setVolume(Number(e.target.value));
            setMuted(false);
          }}
          className={cn("h-1 w-20 cursor-pointer", ink ? "accent-mist" : "accent-teal")}
        />
      </div>
    </div>
  );
}
