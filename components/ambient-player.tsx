"use client";

import { useAmbient } from "@/components/ambient-context";

type AmbientPlayerProps = {
  labelOn: string;
  labelOff: string;
  ariaOn: string;
  ariaOff: string;
};

export default function AmbientPlayer({ labelOn, labelOff, ariaOn, ariaOff }: AmbientPlayerProps) {
  const { playing, toggle } = useAmbient();

  return (
    <button
      type="button"
      className={`sound-toggle${playing ? " is-playing" : ""}`}
      onClick={() => void toggle()}
      aria-pressed={playing}
      aria-label={playing ? ariaOn : ariaOff}
    >
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span>{playing ? labelOn : labelOff}</span>
      <span className="sound-hint">{playing ? "ON" : "OFF"}</span>
    </button>
  );
}
