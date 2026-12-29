import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Generates a subtle, low-volume ambient synthesizer pad using Web Audio API.
 * Disabled by default; starts only on explicit user interaction.
 */
export function useAmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);

  const stopAudio = useCallback(() => {
    const ctx = ctxRef.current;
    const master = masterGainRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => {
        oscsRef.current.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore already stopped
          }
        });
        oscsRef.current = [];
        void ctx.close();
        ctxRef.current = null;
        masterGainRef.current = null;
      }, 380);
    }
    setIsPlaying(false);
  }, []);

  const startAudio = useCallback(() => {
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 0.8);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Warm futuristic fifth + ninth pad (A2, E3, B3)
    const freqs = [110, 164.81, 246.94];
    const oscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1) * 4;
      osc.connect(filter);
      osc.start();
      return osc;
    });

    ctxRef.current = ctx;
    masterGainRef.current = masterGain;
    oscsRef.current = oscs;
    setIsPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  }, [isPlaying, startAudio, stopAudio]);

  useEffect(() => {
    return () => {
      oscsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch {
          // noop
        }
      });
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return { isPlaying, toggle };
}
