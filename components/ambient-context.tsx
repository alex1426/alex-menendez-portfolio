"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type StationId = "mist" | "orbit" | "embers";

type AmbientContextValue = {
  playing: boolean;
  station: StationId;
  toggle: () => void;
  setStation: (id: StationId) => void;
};

const AmbientContext = createContext<AmbientContextValue | null>(null);

export function useAmbient() {
  const value = useContext(AmbientContext);
  if (!value) throw new Error("useAmbient must be used inside AmbientProvider");
  return value;
}

export function AmbientProvider({ children }: { children: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const [station, setStation] = useState<StationId>("mist");

  useEffect(() => {
    document.documentElement.classList.toggle("is-ambient", playing);
    return () => document.documentElement.classList.remove("is-ambient");
  }, [playing]);

  const toggle = useCallback(() => {
    setPlaying((current) => !current);
  }, []);

  const value = useMemo(() => ({ playing, station, toggle, setStation }), [playing, station, toggle]);

  return <AmbientContext.Provider value={value}>{children}</AmbientContext.Provider>;
}
