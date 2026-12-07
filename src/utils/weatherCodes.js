// WMO weather codes -> label + visual "kind"
const CODES = {
  0: ["Clear sky", "clear"],
  1: ["Mostly clear", "clear"],
  2: ["Partly cloudy", "cloudy"],
  3: ["Overcast", "cloudy"],
  45: ["Fog", "fog"],
  48: ["Freezing fog", "fog"],
  51: ["Light drizzle", "rain"],
  53: ["Drizzle", "rain"],
  55: ["Heavy drizzle", "rain"],
  56: ["Freezing drizzle", "rain"],
  57: ["Freezing drizzle", "rain"],
  61: ["Light rain", "rain"],
  63: ["Rain", "rain"],
  65: ["Heavy rain", "rain"],
  66: ["Freezing rain", "rain"],
  67: ["Freezing rain", "rain"],
  71: ["Light snow", "snow"],
  73: ["Snow", "snow"],
  75: ["Heavy snow", "snow"],
  77: ["Snow grains", "snow"],
  80: ["Rain showers", "rain"],
  81: ["Rain showers", "rain"],
  82: ["Violent showers", "rain"],
  85: ["Snow showers", "snow"],
  86: ["Heavy snow showers", "snow"],
  95: ["Thunderstorm", "storm"],
  96: ["Thunderstorm with hail", "storm"],
  99: ["Severe thunderstorm", "storm"],
};

const ICONS = {
  clear: ["☀️", "🌙"],
  cloudy: ["⛅", "☁️"],
  fog: ["🌫️", "🌫️"],
  rain: ["🌧️", "🌧️"],
  snow: ["❄️", "❄️"],
  storm: ["⛈️", "⛈️"],
};

export function describe(code, isDay = true) {
  const [label, kind] = CODES[code] || ["Unknown", "cloudy"];
  return { label, kind, icon: ICONS[kind][isDay ? 0 : 1] };
}

// Full class strings so Tailwind can detect them.
const SKIES = {
  "clear-day": "from-sky-400 via-blue-500 to-indigo-700",
  "clear-night": "from-slate-950 via-indigo-950 to-slate-900",
  "cloudy-day": "from-slate-400 via-slate-500 to-slate-700",
  "cloudy-night": "from-slate-800 via-slate-900 to-slate-950",
  "fog-day": "from-zinc-400 via-zinc-500 to-zinc-600",
  "fog-night": "from-zinc-700 via-zinc-800 to-zinc-900",
  "rain-day": "from-slate-500 via-slate-700 to-slate-800",
  "rain-night": "from-slate-800 via-slate-900 to-black",
  "snow-day": "from-sky-200 via-slate-400 to-slate-500",
  "snow-night": "from-slate-700 via-slate-800 to-slate-900",
  "storm-day": "from-slate-700 via-slate-800 to-indigo-950",
  "storm-night": "from-slate-900 via-indigo-950 to-black",
};

export const skyClasses = (kind, isDay) => SKIES[`${kind}-${isDay ? "day" : "night"}`];

export const hourOf = (iso) => Number(iso.slice(11, 13));
export const isDaylightHour = (iso) => hourOf(iso) >= 6 && hourOf(iso) < 19;

export function windDirection(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  return dirs[Math.round(deg / 45) % 8];
}

export function uvLabel(uv) {
  if (uv < 3) return "Low";
  if (uv < 6) return "Moderate";
  if (uv < 8) return "High";
  if (uv < 11) return "Very high";
  return "Extreme";
}
