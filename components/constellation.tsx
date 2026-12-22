"use client";

import { useEffect, useMemo, useState } from "react";
import { useAmbient, type StationId } from "@/components/ambient-context";
import { type Locale } from "@/data/copy";

type Star = { id: string; x: number; y: number; freq: number };
type Sky = { stars: Star[]; map: [string, string][] };

const SKIES: Record<StationId, Sky> = {
  mist: {
    stars: [
      { id: "m1", x: 8, y: 62, freq: 196 },
      { id: "m2", x: 18, y: 38, freq: 220 },
      { id: "m3", x: 28, y: 58, freq: 233 },
      { id: "m4", x: 36, y: 24, freq: 261.63 },
      { id: "m5", x: 48, y: 48, freq: 293.66 },
      { id: "m6", x: 58, y: 18, freq: 311.13 },
      { id: "m7", x: 70, y: 42, freq: 329.63 },
      { id: "m8", x: 78, y: 68, freq: 349.23 },
      { id: "m9", x: 88, y: 32, freq: 392 },
      { id: "m10", x: 42, y: 74, freq: 174.61 },
    ],
    map: [
      ["m1", "m2"],
      ["m2", "m4"],
      ["m2", "m3"],
      ["m3", "m5"],
      ["m4", "m5"],
      ["m5", "m7"],
      ["m6", "m7"],
      ["m7", "m9"],
      ["m5", "m10"],
      ["m10", "m8"],
    ],
  },
  orbit: {
    stars: [
      { id: "o1", x: 50, y: 12, freq: 261.63 },
      { id: "o2", x: 72, y: 22, freq: 293.66 },
      { id: "o3", x: 86, y: 42, freq: 329.63 },
      { id: "o4", x: 74, y: 64, freq: 349.23 },
      { id: "o5", x: 50, y: 74, freq: 196 },
      { id: "o6", x: 26, y: 64, freq: 220 },
      { id: "o7", x: 14, y: 42, freq: 246.94 },
      { id: "o8", x: 28, y: 22, freq: 277.18 },
      { id: "o9", x: 50, y: 42, freq: 392 },
    ],
    map: [
      ["o1", "o2"],
      ["o2", "o3"],
      ["o3", "o4"],
      ["o4", "o5"],
      ["o5", "o6"],
      ["o6", "o7"],
      ["o7", "o8"],
      ["o8", "o1"],
      ["o9", "o1"],
      ["o9", "o3"],
      ["o9", "o5"],
      ["o9", "o7"],
    ],
  },
  embers: {
    stars: [
      { id: "e1", x: 12, y: 78, freq: 98 },
      { id: "e2", x: 22, y: 64, freq: 130.81 },
      { id: "e3", x: 18, y: 46, freq: 146.83 },
      { id: "e4", x: 34, y: 70, freq: 164.81 },
      { id: "e5", x: 38, y: 50, freq: 174.61 },
      { id: "e6", x: 48, y: 34, freq: 196 },
      { id: "e7", x: 58, y: 58, freq: 220 },
      { id: "e8", x: 64, y: 22, freq: 246.94 },
      { id: "e9", x: 76, y: 40, freq: 261.63 },
      { id: "e10", x: 84, y: 16, freq: 329.63 },
      { id: "e11", x: 88, y: 52, freq: 293.66 },
    ],
    map: [
      ["e1", "e2"],
      ["e2", "e3"],
      ["e1", "e4"],
      ["e2", "e5"],
      ["e4", "e5"],
      ["e5", "e6"],
      ["e5", "e7"],
      ["e6", "e8"],
      ["e7", "e9"],
      ["e8", "e10"],
      ["e9", "e11"],
      ["e8", "e9"],
    ],
  },
};

type ConstellationProps = {
  eyebrow: string;
  title: string;
  titleEm: string;
  lead: string;
  hint: string;
  stationAria: string;
  stationLabels: Record<StationId, string>;
  locale: Locale;
};

export default function Constellation({
  eyebrow,
  title,
  titleEm,
  lead,
  hint,
  stationAria,
  stationLabels,
}: ConstellationProps) {
  const { station, setStation, playBlip, setSkyInView } = useAmbient();
  const stationLabel = stationLabels[station];
  const sky = SKIES[station];
  const [path, setPath] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);

  useEffect(() => {
    const section = document.getElementById("sky");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSkyInView(entry.isIntersecting && entry.intersectionRatio > 0.18),
      { threshold: [0, 0.18, 0.35, 0.6] },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      setSkyInView(false);
    };
  }, [setSkyInView]);

  useEffect(() => {
    setPath([]);
    setHover(null);
  }, [station]);

  const byId = useMemo(() => new Map(sky.stars.map((star) => [star.id, star])), [sky]);

  const userLines = useMemo(() => {
    const lines: [string, string][] = [];
    for (let index = 1; index < path.length; index += 1) {
      lines.push([path[index - 1], path[index]]);
    }
    return lines;
  }, [path]);

  const preview =
    hover && path.length > 0 && hover !== path[path.length - 1] ? ([path[path.length - 1], hover] as const) : null;
  const lastId = path[path.length - 1];

  const spark = (star: Star) => {
    playBlip(star.freq);
    setPath((current) => {
      if (current[current.length - 1] === star.id) return current.slice(0, -1);
      return [...current, star.id];
    });
  };

  const draw = (from: string, to: string, className: string, key: string) => {
    const a = byId.get(from);
    const b = byId.get(to);
    if (!a || !b) return null;
    return <line key={key} className={className} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
  };

  return (
    <section className="sky-section page-pad" id="sky">
      <div className="section-title reveal">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>
            {title}
            <br />
            <em>{titleEm}</em>
          </h2>
        </div>
        <p className="section-aside">{lead}</p>
      </div>
      <div className="station-row" role="radiogroup" aria-label={stationAria}>
        {(Object.keys(stationLabels) as StationId[]).map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={station === id}
            className={station === id ? "is-active" : ""}
            onClick={() => void setStation(id)}
          >
            {stationLabels[id]}
          </button>
        ))}
      </div>
      <div className="reveal">
      <div className={`constellation is-${station}`}>
        <span className="sky-station-tag">{stationLabel}</span>
        <svg className="constellation-map" viewBox="0 0 100 80" role="img" aria-hidden="true">
          {sky.map.map(([from, to]) => draw(from, to, "is-map", `full-${from}-${to}`))}
          {userLines.map(([from, to], index) => draw(from, to, "is-on", `path-${from}-${to}-${index}`))}
          {preview ? draw(preview[0], preview[1], "is-preview", "preview") : null}
        </svg>
        {sky.stars.map((star) => {
          const on = path.includes(star.id);
          return (
            <button
              key={star.id}
              type="button"
              className={`sky-star${on ? " is-on" : ""}${hover === star.id ? " is-hover" : ""}${lastId === star.id ? " is-last" : ""}`}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              aria-pressed={on}
              aria-label={star.id}
              onMouseEnter={() => setHover(star.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => spark(star)}
            >
              ✳
            </button>
          );
        })}
      </div>
      </div>
      <p className="sky-hint">{hint}</p>
    </section>
  );
}
