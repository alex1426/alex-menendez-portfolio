"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export type StationId = "mist" | "orbit" | "embers";

type Station = {
  notes: number[];
  types: OscillatorType[];
  master: number;
};

const AMBIENT: Station = {
  notes: [110, 164.81, 220, 329.63],
  types: ["sine", "triangle", "sine", "triangle"],
  master: 0.045,
};

const STATIONS: Record<StationId, Station> = {
  mist: {
    notes: [110, 164.81, 220, 329.63],
    types: ["sine", "triangle", "sine", "triangle"],
    master: 0.042,
  },
  orbit: {
    notes: [130.81, 196, 261.63, 392],
    types: ["sine", "sine", "triangle", "sine"],
    master: 0.038,
  },
  embers: {
    notes: [98, 146.83, 174.61, 246.94],
    types: ["triangle", "sine", "triangle", "sine"],
    master: 0.045,
  },
};

type AmbientContextValue = {
  playing: boolean;
  station: StationId;
  skyPlaying: boolean;
  skyInView: boolean;
  toggle: () => Promise<void>;
  setStation: (id: StationId) => Promise<void>;
  setSkyInView: (visible: boolean) => void;
  playBlip: (frequency: number) => void;
};

const AmbientContext = createContext<AmbientContextValue | null>(null);

export function useAmbient() {
  const value = useContext(AmbientContext);
  if (!value) throw new Error("useAmbient must be used inside AmbientProvider");
  return value;
}

function stopNodes(nodes: OscillatorNode[]) {
  nodes.forEach((oscillator) => {
    try {
      oscillator.stop();
      oscillator.disconnect();
    } catch {
      /* already stopped */
    }
  });
}

export function AmbientProvider({ children }: { children: React.ReactNode }) {
  const contextRef = useRef<AudioContext | null>(null);
  const ambientMasterRef = useRef<GainNode | null>(null);
  const skyMasterRef = useRef<GainNode | null>(null);
  const ambientOscRef = useRef<OscillatorNode[]>([]);
  const skyOscRef = useRef<OscillatorNode[]>([]);
  const [playing, setPlaying] = useState(false);
  const [skyPlaying, setSkyPlaying] = useState(false);
  const [skyInView, setSkyInView] = useState(false);
  const [station, setStationState] = useState<StationId>("mist");
  const skyInViewRef = useRef(false);

  const ensureContext = useCallback(async () => {
    const Ctor = window.AudioContext;
    if (!Ctor) return null;
    if (!contextRef.current || contextRef.current.state === "closed") {
      contextRef.current = new Ctor();
    }
    if (contextRef.current.state === "suspended") await contextRef.current.resume();
    return contextRef.current;
  }, []);

  const startVoice = useCallback(
    async (preset: Station, masterRef: React.MutableRefObject<GainNode | null>, oscRef: React.MutableRefObject<OscillatorNode[]>) => {
      const context = await ensureContext();
      if (!context) return;
      stopNodes(oscRef.current);
      oscRef.current = [];
      if (!masterRef.current) {
        const master = context.createGain();
        master.gain.value = 0.0001;
        master.connect(context.destination);
        masterRef.current = master;
      }
      const now = context.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.setTargetAtTime(preset.master, now, 1.1);
      const oscillators: OscillatorNode[] = [];
      preset.notes.forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = preset.types[index];
        oscillator.frequency.value = frequency;
        gain.gain.value = [0.19, 0.12, 0.07, 0.045][index] ?? 0.05;
        oscillator.connect(gain);
        gain.connect(masterRef.current!);
        oscillator.start();
        oscillators.push(oscillator);
      });
      oscRef.current = oscillators;
    },
    [ensureContext],
  );

  const fadeVoice = useCallback((master: GainNode | null, oscRef: React.MutableRefObject<OscillatorNode[]>) => {
    const context = contextRef.current;
    if (!context || !master) {
      stopNodes(oscRef.current);
      oscRef.current = [];
      return;
    }
    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setTargetAtTime(0.0001, now, 0.3);
    window.setTimeout(() => {
      stopNodes(oscRef.current);
      oscRef.current = [];
    }, 700);
  }, []);

  useEffect(
    () => () => {
      document.documentElement.classList.remove("is-ambient");
      stopNodes(ambientOscRef.current);
      stopNodes(skyOscRef.current);
      if (contextRef.current && contextRef.current.state !== "closed") void contextRef.current.close();
    },
    [],
  );

  useEffect(() => {
    document.documentElement.classList.toggle("is-ambient", playing);
  }, [playing]);

  useEffect(() => {
    skyInViewRef.current = skyInView;
    if (!skyInView) fadeVoice(skyMasterRef.current, skyOscRef);
  }, [skyInView, fadeVoice]);

  const toggle = useCallback(async () => {
    if (playing) {
      setPlaying(false);
      fadeVoice(ambientMasterRef.current, ambientOscRef);
      return;
    }
    setPlaying(true);
    try {
      await startVoice(AMBIENT, ambientMasterRef, ambientOscRef);
    } catch {
      /* visual ambient still runs */
    }
  }, [playing, fadeVoice, startVoice]);

  const setStation = useCallback(
    async (id: StationId) => {
      setStationState(id);
      setSkyPlaying(true);
      if (!skyInViewRef.current) return;
      try {
        await startVoice(STATIONS[id], skyMasterRef, skyOscRef);
      } catch {
        /* constellation still switches */
      }
    },
    [startVoice],
  );

  useEffect(() => {
    if (!skyInView || !skyPlaying) return;
    void startVoice(STATIONS[station], skyMasterRef, skyOscRef);
  }, [skyInView, skyPlaying, station, startVoice]);

  const playBlip = useCallback(
    (frequency: number) => {
      if (!skyInViewRef.current) return;
      void (async () => {
        try {
          const context = await ensureContext();
          if (!context) return;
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
    },
    [ensureContext],
  );

  const value = useMemo(
    () => ({ playing, station, skyPlaying, skyInView, toggle, setStation, setSkyInView, playBlip }),
    [playing, station, skyPlaying, skyInView, toggle, setStation, playBlip],
  );

  return <AmbientContext.Provider value={value}>{children}</AmbientContext.Provider>;
}
