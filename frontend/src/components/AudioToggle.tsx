"use client";

import { useEffect, useRef, useState } from "react";

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }

    try {
      audio.volume = 0.45;
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/beach-peaceful.mp3"
        loop
        preload="none"
      />
      <button
        type="button"
        className="audio-toggle"
        aria-pressed={playing}
        aria-label={
          playing
            ? "Mute peaceful beach music"
            : "Play peaceful beach music"
        }
        onClick={() => void handleToggle()}
      >
        <span className="audio-dot" aria-hidden="true" />
        {playing ? "Beach music on" : "Beach music"}
      </button>
    </>
  );
}
