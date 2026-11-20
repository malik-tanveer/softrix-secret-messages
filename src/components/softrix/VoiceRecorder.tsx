import { Mic, RotateCcw, Square, Trash2, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { MAX_AUDIO_BYTES, MAX_RECORDING_SECONDS } from "@/lib/secret-rules";
import { AudioPlayer, formatTime } from "./AudioPlayer";

export type VoiceValue = { blob: Blob; mimeType: string; name: string } | null;

function pickMime() {
  if (typeof MediaRecorder === "undefined") return "";
  for (const m of ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"]) {
    if (MediaRecorder.isTypeSupported(m)) return m;
  }
  return "";
}

export function VoiceRecorder({ value, onChange }: { value: VoiceValue; onChange: (v: VoiceValue) => void }) {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const recRef = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const timer = useRef<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!value) {
      setUrl(null);
      return undefined;
    }
    const u = URL.createObjectURL(value.blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [value]);

  useEffect(() => () => stopTracks(), []);

  function stopTracks() {
    if (timer.current) window.clearInterval(timer.current);
    recRef.current?.stream.getTracks().forEach((t) => t.stop());
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error("Recording isn't supported in this browser. Try uploading a file instead.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mime = pickMime();
      const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      chunks.current = [];
      rec.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      rec.onstop = () => {
        const type = (rec.mimeType || mime || "audio/webm").split(";")[0]!;
        const blob = new Blob(chunks.current, { type });
        stopTracks();
        setRecording(false);
        if (blob.size > MAX_AUDIO_BYTES) {
          toast.error("Recording is larger than 10 MB.");
          return;
        }
        if (blob.size === 0) {
          toast.error("Nothing was recorded. Please try again.");
          return;
        }
        onChange({ blob, mimeType: type, name: "Voice recording" });
      };
      recRef.current = rec;
      rec.start(250);
      setElapsed(0);
      setRecording(true);
      const began = Date.now();
      timer.current = window.setInterval(() => {
        const s = Math.floor((Date.now() - began) / 1000);
        setElapsed(s);
        if (s >= MAX_RECORDING_SECONDS) rec.state === "recording" && rec.stop();
      }, 250);
    } catch {
      toast.error("Microphone access was blocked. Allow it in your browser to record.");
    }
  }

  function stop() {
    if (recRef.current?.state === "recording") recRef.current.stop();
  }

  function onFile(f: File | undefined) {
    if (!f) return;
    if (!f.type.startsWith("audio/")) {
      toast.error("Please choose an audio file.");
      return;
    }
    if (f.size > MAX_AUDIO_BYTES) {
      toast.error("Audio files must be under 10 MB.");
      return;
    }
    onChange({ blob: f, mimeType: f.type, name: f.name });
  }

  if (value && url) {
    return (
      <div className="space-y-4 animate-fade-up">
        <AudioPlayer src={url} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="truncate text-sm text-muted-foreground">
            {value.name} · {(value.blob.size / 1024 / 1024).toFixed(2)} MB
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => onChange(null)}>
              <Trash2 /> Delete
            </Button>
            <Button type="button" variant="secondary" size="sm" onClick={() => { onChange(null); void start(); }}>
              <RotateCcw /> Re-record
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-dashed border-input bg-muted/50 p-6 text-center sm:p-10">
      <div className="relative mx-auto h-24 w-24">
        {recording && (
          <>
            <span className="absolute inset-0 rounded-full bg-destructive/30 animate-pulse-ring" />
            <span className="absolute inset-0 rounded-full bg-destructive/20 animate-pulse-ring [animation-delay:0.8s]" />
          </>
        )}
        <button
          type="button"
          onClick={recording ? stop : start}
          aria-label={recording ? "Stop recording" : "Start recording"}
          className={
            "relative grid h-24 w-24 place-items-center rounded-full shadow-elevated transition-transform hover:scale-105 active:scale-95 " +
            (recording ? "bg-destructive text-destructive-foreground" : "bg-ink-gradient text-mist")
          }
        >
          {recording ? <Square className="h-7 w-7 fill-current" /> : <Mic className="h-8 w-8" />}
        </button>
      </div>
      <p className="mt-5 font-mono text-2xl font-medium tabular-nums text-foreground">{formatTime(elapsed)}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {recording ? "Recording… tap to stop" : `Tap to record · up to ${MAX_RECORDING_SECONDS / 60} minutes`}
      </p>
      {!recording && (
        <>
          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="audio/*"
            className="sr-only"
            onChange={(e) => {
              onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <Button type="button" variant="outline" onClick={() => fileRef.current?.click()}>
            <Upload /> Upload audio file
          </Button>
          <p className="mt-2 text-xs text-muted-foreground">MP3, WAV, M4A, OGG or WebM · max 10 MB</p>
        </>
      )}
    </div>
  );
}
