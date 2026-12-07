import { describe, hourOf, isDaylightHour } from "../utils/weatherCodes.js";

export default function HourlyForecast({ data }) {
  const { hourly, current } = data;
  const start = Math.max(0, hourly.time.findIndex((t) => t >= current.time.slice(0, 13) + ":00"));
  const hours = hourly.time.slice(start, start + 24).map((time, i) => {
    const idx = start + i;
    return {
      time,
      temp: hourly.temperature_2m[idx],
      code: hourly.weather_code[idx],
      rain: hourly.precipitation_probability[idx],
    };
  });

  const fmt = (t, i) => {
    if (i === 0) return "Now";
    const h = hourOf(t);
    return `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
  };

  return (
    <section
      className="animate-rise rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl"
      style={{ animationDelay: "0.15s" }}
    >
      <h2 className="mb-4 font-display text-lg font-medium">Next 24 hours</h2>
      <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {hours.map((h, i) => (
          <li
            key={h.time}
            className={`flex min-w-[4.5rem] flex-col items-center gap-1.5 rounded-2xl px-3 py-3 transition hover:bg-white/10 ${
              i === 0 ? "bg-white/15" : ""
            }`}
          >
            <span className="text-sm text-white/75">{fmt(h.time, i)}</span>
            <span className="text-2xl" aria-hidden="true">{describe(h.code, isDaylightHour(h.time)).icon}</span>
            <span className="font-display text-lg font-medium">{Math.round(h.temp)}°</span>
            <span className={`text-xs ${h.rain >= 30 ? "text-sky-200" : "text-white/45"}`}>{h.rain}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
