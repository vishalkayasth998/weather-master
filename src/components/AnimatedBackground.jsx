import { useMemo } from "react";
import { skyClasses } from "../utils/weatherCodes.js";

const rand = (min, max) => min + Math.random() * (max - min);

function Rain({ heavy }) {
  const drops = useMemo(
    () =>
      Array.from({ length: heavy ? 90 : 60 }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        delay: rand(0, 3),
        duration: rand(0.7, 1.3),
        height: rand(28, 52),
      })),
    [heavy]
  );
  return drops.map((d) => (
    <span
      key={d.id}
      className="absolute top-0 w-px animate-fall bg-gradient-to-b from-transparent to-white/50"
      style={{
        left: `${d.left}%`,
        height: d.height,
        animationDelay: `${d.delay}s`,
        animationDuration: `${d.duration}s`,
      }}
    />
  ));
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        delay: rand(0, 8),
        duration: rand(7, 14),
        size: rand(3, 7),
      })),
    []
  );
  return flakes.map((f) => (
    <span
      key={f.id}
      className="absolute top-0 animate-snow rounded-full bg-white/80"
      style={{
        left: `${f.left}%`,
        width: f.size,
        height: f.size,
        animationDelay: `${f.delay}s`,
        animationDuration: `${f.duration}s`,
      }}
    />
  ));
}

function Clouds({ count, dark }) {
  const clouds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        top: rand(2, 55),
        width: rand(220, 420),
        duration: rand(70, 130),
        delay: -rand(0, 100),
      })),
    [count]
  );
  return clouds.map((c) => (
    <span
      key={c.id}
      className={`absolute left-0 animate-drift rounded-full blur-3xl ${
        dark ? "bg-slate-300/20" : "bg-white/30"
      }`}
      style={{
        top: `${c.top}%`,
        width: c.width,
        height: c.width * 0.32,
        animationDuration: `${c.duration}s`,
        animationDelay: `${c.delay}s`,
      }}
    />
  ));
}

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        top: rand(0, 70),
        size: rand(1, 2.6),
        delay: rand(0, 5),
        duration: rand(2.5, 6),
      })),
    []
  );
  return stars.map((s) => (
    <span
      key={s.id}
      className="absolute animate-twinkle rounded-full bg-white"
      style={{
        left: `${s.left}%`,
        top: `${s.top}%`,
        width: s.size,
        height: s.size,
        animationDelay: `${s.delay}s`,
        animationDuration: `${s.duration}s`,
      }}
    />
  ));
}

export default function AnimatedBackground({ kind, isDay }) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b transition-colors duration-1000 ${skyClasses(
        kind,
        isDay
      )}`}
    >
      {kind === "clear" && isDay && (
        <span className="absolute -right-24 -top-24 h-[28rem] w-[28rem] animate-glow rounded-full bg-amber-200/60 blur-3xl" />
      )}
      {kind === "clear" && !isDay && (
        <>
          <Stars />
          <span className="absolute right-[12%] top-[10%] h-20 w-20 animate-glow rounded-full bg-slate-100/90 shadow-[0_0_80px_20px_rgba(226,232,240,0.35)]" />
        </>
      )}
      {!isDay && kind === "cloudy" && <Stars />}
      {(kind === "clear" || kind === "cloudy") && <Clouds count={kind === "cloudy" ? 6 : 3} dark={!isDay} />}
      {(kind === "rain" || kind === "storm") && (
        <>
          <Clouds count={5} dark />
          <Rain heavy={kind === "storm"} />
        </>
      )}
      {kind === "storm" && <span className="absolute inset-0 animate-flash bg-white" />}
      {kind === "snow" && (
        <>
          <Clouds count={4} dark={!isDay} />
          <Snow />
        </>
      )}
      {kind === "fog" && <Clouds count={8} dark={!isDay} />}
      <span className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
    </div>
  );
}
