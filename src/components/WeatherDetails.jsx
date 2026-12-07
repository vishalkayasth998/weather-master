import { uvLabel, windDirection } from "../utils/weatherCodes.js";

const time = (iso) =>
  new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

function Tile({ label, value, note, children, delay }) {
  return (
    <div
      className="animate-rise rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl transition hover:bg-white/15"
      style={{ animationDelay: `${delay}s` }}
    >
      <p className="text-sm text-white/70">{label}</p>
      <p className="mt-2 font-display text-3xl font-medium">{value}</p>
      {children}
      {note && <p className="mt-1 text-sm text-white/65">{note}</p>}
    </div>
  );
}

export default function WeatherDetails({ data, units }) {
  const { current, daily } = data;
  const speedUnit = units === "metric" ? "km/h" : "mph";
  const uv = daily.uv_index_max[0];
  const humidity = current.relative_humidity_2m;

  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-3">
      <Tile label="Wind" value={`${Math.round(current.wind_speed_10m)} ${speedUnit}`} delay={0.3}
        note={`From the ${windDirection(current.wind_direction_10m)}`}>
        <span
          className="mt-2 inline-block text-xl transition-transform duration-1000"
          style={{ transform: `rotate(${current.wind_direction_10m + 180}deg)` }}
          aria-hidden="true"
        >↑</span>
      </Tile>

      <Tile label="Humidity" value={`${humidity}%`} delay={0.35}
        note={humidity > 70 ? "Feels muggy" : humidity < 35 ? "Dry air" : "Comfortable"}>
        <div className="mt-3 h-1.5 rounded-full bg-white/15">
          <div className="h-full rounded-full bg-sky-300 transition-all duration-1000" style={{ width: `${humidity}%` }} />
        </div>
      </Tile>

      <Tile label="UV index" value={Math.round(uv)} delay={0.4} note={uvLabel(uv)}>
        <div className="mt-3 h-1.5 rounded-full bg-white/15">
          <div className="h-full rounded-full bg-gradient-to-r from-lime-300 via-amber-300 to-rose-400 transition-all duration-1000"
            style={{ width: `${Math.min(uv / 11, 1) * 100}%` }} />
        </div>
      </Tile>

      <Tile label="Pressure" value={`${Math.round(current.pressure_msl)} hPa`} delay={0.45}
        note={current.pressure_msl < 1009 ? "Low – unsettled" : current.pressure_msl > 1022 ? "High – settled" : "Normal"} />
      <Tile label="Sunrise" value={time(daily.sunrise[0])} delay={0.5} note="First light today" />
      <Tile label="Sunset" value={time(daily.sunset[0])} delay={0.55} note="Last light today" />
    </section>
  );
}
