import { describe } from "../utils/weatherCodes.js";

export default function DailyForecast({ data }) {
  const { daily } = data;
  const weekMin = Math.min(...daily.temperature_2m_min);
  const weekMax = Math.max(...daily.temperature_2m_max);
  const span = weekMax - weekMin || 1;

  return (
    <section
      className="animate-rise rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl"
      style={{ animationDelay: "0.25s" }}
    >
      <h2 className="mb-2 font-display text-lg font-medium">7-day forecast</h2>
      <ul className="divide-y divide-white/10">
        {daily.time.map((date, i) => {
          const lo = daily.temperature_2m_min[i];
          const hi = daily.temperature_2m_max[i];
          const name = i === 0 ? "Today" : new Date(date + "T00:00").toLocaleDateString("en-US", { weekday: "short" });
          const rain = daily.precipitation_probability_max[i];
          return (
            <li key={date} className="grid grid-cols-[3.5rem_2rem_2.5rem_1fr_2.5rem] items-center gap-3 py-3 sm:grid-cols-[4.5rem_2rem_3rem_1fr_3rem]">
              <span className="font-medium">{name}</span>
              <span className="text-xl" aria-hidden="true">{describe(daily.weather_code[i]).icon}</span>
              <span className={`text-xs ${rain >= 30 ? "text-sky-200" : "text-white/45"}`}>{rain}%</span>
              <div className="flex items-center gap-3">
                <span className="w-7 text-right text-white/65">{Math.round(lo)}°</span>
                <div className="relative h-1.5 flex-1 rounded-full bg-white/15">
                  <span
                    className="absolute inset-y-0 origin-left animate-grow rounded-full bg-gradient-to-r from-sky-300 to-amber-300"
                    style={{
                      left: `${((lo - weekMin) / span) * 100}%`,
                      width: `${Math.max(((hi - lo) / span) * 100, 6)}%`,
                      animationDelay: `${0.4 + i * 0.07}s`,
                    }}
                  />
                </div>
              </div>
              <span className="text-right font-medium">{Math.round(hi)}°</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
