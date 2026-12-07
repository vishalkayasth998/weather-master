import { describe } from "../utils/weatherCodes.js";

export default function CurrentWeather({ place, data, units }) {
  const { current, daily } = data;
  const isDay = current.is_day === 1;
  const { label, icon } = describe(current.weather_code, isDay);
  const deg = units === "metric" ? "°C" : "°F";

  const when = new Date(current.time).toLocaleString("en-US", {
    weekday: "long",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <section className="animate-rise text-center md:text-left">
      <p className="text-sm text-white/75">{when} · local time</p>
      <h1 className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">{place.name}</h1>
      <p className="text-white/70">{place.region}</p>

      <div className="mt-6 flex flex-col items-center gap-2 md:flex-row md:items-center md:gap-8">
        <div className="flex items-start font-display font-light leading-none tracking-tighter">
          <span className="text-[7.5rem] sm:text-[10rem]">{Math.round(current.temperature_2m)}</span>
          <span className="mt-4 text-4xl sm:mt-7 sm:text-5xl">{deg}</span>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <span className="animate-float text-7xl drop-shadow-xl sm:text-8xl" role="img" aria-label={label}>
            {icon}
          </span>
          <p className="mt-2 font-display text-2xl font-medium">{label}</p>
          <p className="text-white/75">
            Feels like {Math.round(current.apparent_temperature)}° &nbsp;|&nbsp; H {Math.round(daily.temperature_2m_max[0])}° L{" "}
            {Math.round(daily.temperature_2m_min[0])}°
          </p>
        </div>
      </div>
    </section>
  );
}
