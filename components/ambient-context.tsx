"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export type StationId = "mist" | "orbit" | "embers";

type AmbientContextValue = {
  playing: boolean;
  station: StationId;
  toggle: () => void;
  setStation: (id: StationId) => void;
  playBlip: (frequency: number) => void;
};

const AmbientContext = createContext<AmbientContextValue | null>(null);

export function useAmbient() {
  const value = useContext(AmbientContext);
  if (!value) throw new Error("useAmbient must be used inside AmbientProvider");
  return value;
}

export function AmbientProvider({ children }: { children: React.ReactNode }) {
  const contextRef = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [station, setStation] = useState<StationId>("mist");

  useEffect(() => {
    document.documentElement.classList.toggle("is-ambient", playing);
    return () => document.documentElement.classList.remove("is-ambient");
  }, [playing]);

  useEffect(
    () => () => {
      if (contextRef.current && contextRef.current.state !== "closed") void contextRef.current.close();
    },
    [],
  );

  const toggle = useCallback(() => {
    setPlaying((current) => !current);
  }, []);

  const playBlip = useCallback((frequency: number) => {
    void (async () => {
      try {
        const Ctor = window.AudioContext;
        if (!Ctor) return;
        if (!contextRef.current || contextRef.current.state === "closed") {
          contextRef.current = new Ctor();
        }
        if (contextRef.current.state === "suspended") await contextRef.current.resume();
        const context = contextRef.current;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.value = 0.0001;
        oscillator.connect(gain);
        gain.connect(context.destination);
        const now = context.currentTime;
        gain.gain.setTargetAtTime(0.08, now, 0.02);
        gain.gain.setTargetAtTime(0.0001, now + 0.18, 0.12);
        oscillator.start(now);
        oscillator.stop(now + 0.55);
      } catch {
        /* ignore */
      }
    })();
  }, []);

  const value = useMemo(
    () => ({ playing, station, toggle, setStation, playBlip }),
    [playing, station, toggle, playBlip],
  );

  return <AmbientContext.Provider value={value}>{children}</AmbientContext.Provider>;
}
