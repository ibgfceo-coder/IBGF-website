"use client";

import { useEffect, useRef, useState } from "react";

interface ShorelineAudioNodes {
  context: AudioContext;
  masterGain: GainNode;
  noiseSource: AudioBufferSourceNode;
  lfoOsc: OscillatorNode;
  padOscs: OscillatorNode[];
}

function createShorelineSoundscape(): ShorelineAudioNodes {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext })
      .webkitAudioContext;
  const context = new AudioCtx();

  const masterGain = context.createGain();
  masterGain.gain.setValueAtTime(0.0001, context.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.08, context.currentTime + 0.6);
  masterGain.connect(context.destination);

  // Pink-filtered noise buffer for gentle shoreline surf swell
  const bufferSize = context.sampleRate * 4;
  const noiseBuffer = context.createBuffer(1, bufferSize, context.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.099046;
    b1 = 0.963 * b1 + white * 0.2965164;
    b2 = 0.57 * b2 + white * 1.0526913;
    output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.08;
  }

  const noiseSource = context.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;

  const surfFilter = context.createBiquadFilter();
  surfFilter.type = "lowpass";
  surfFilter.frequency.value = 380;

  const surfGain = context.createGain();
  surfGain.gain.value = 0.45;

  // Slow wave LFO modulating surf filter cutoff
  const lfoOsc = context.createOscillator();
  lfoOsc.type = "sine";
  lfoOsc.frequency.value = 0.14;
  const lfoDepth = context.createGain();
  lfoDepth.gain.value = 180;
  lfoOsc.connect(lfoDepth);
  lfoDepth.connect(surfFilter.frequency);

  noiseSource.connect(surfFilter);
  surfFilter.connect(surfGain);
  surfGain.connect(masterGain);

  // Subtle warm coastal ambient pad (C major 9th voices at very low volume)
  const freqs = [130.81, 196.0, 246.94, 293.66];
  const padGain = context.createGain();
  padGain.gain.value = 0.12;
  padGain.connect(masterGain);

  const padOscs = freqs.map((freq) => {
    const osc = context.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(padGain);
    osc.start();
    return osc;
  });

  noiseSource.start();
  lfoOsc.start();

  return { context, masterGain, noiseSource, lfoOsc, padOscs };
}

function stopSoundscape(nodes: ShorelineAudioNodes | null) {
  if (!nodes) return;
  try {
    nodes.noiseSource.stop();
    nodes.lfoOsc.stop();
    nodes.padOscs.forEach((osc) => osc.stop());
    void nodes.context.close();
  } catch {
    // Ignore cleanup errors if context was already closed
  }
}

export function AudioToggle() {
  const [playing, setPlaying] = useState(false);
  const nodesRef = useRef<ShorelineAudioNodes | null>(null);

  useEffect(() => {
    return () => {
      stopSoundscape(nodesRef.current);
      nodesRef.current = null;
    };
  }, []);

  const handleToggle = () => {
    if (playing) {
      stopSoundscape(nodesRef.current);
      nodesRef.current = null;
      setPlaying(false);
      return;
    }

    try {
      const nodes = createShorelineSoundscape();
      nodesRef.current = nodes;
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <button
      type="button"
      className="audio-toggle"
      aria-pressed={playing}
      aria-label={
        playing
          ? "Mute ambient shoreline audio"
          : "Play ambient shoreline audio"
      }
      title="Synthesized ambient shoreline audio preview (pending official client audio track)"
      onClick={handleToggle}
    >
      <span className="audio-dot" aria-hidden="true" />
      {playing ? "Audio on" : "Sound off"}
    </button>
  );
}
