import { useWeather } from "./hooks/useWeather.js";
import { describe } from "./utils/weatherCodes.js";
import AnimatedBackground from "./components/AnimatedBackground.jsx";
import SearchBar from "./components/SearchBar.jsx";
import CurrentWeather from "./components/CurrentWeather.jsx";
import HourlyForecast from "./components/HourlyForecast.jsx";
import DailyForecast from "./components/DailyForecast.jsx";
import WeatherDetails from "./components/WeatherDetails.jsx";
import Loader from "./components/Loader.jsx";

export default function App() {
  const { place, setPlace, units, setUnits, data, loading, error } = useWeather();

  const isDay = data ? data.current.is_day === 1 : true;
  const kind = data ? describe(data.current.weather_code, isDay).kind : "clear";

  return (
    <div className="min-h-screen">
      <AnimatedBackground kind={kind} isDay={isDay} />

      <div className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <header className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2 font-display text-xl font-bold tracking-tight">
            <span className="animate-float text-2xl" aria-hidden="true">🌤️</span>
            Weather Master
          </div>

          <SearchBar onSelect={setPlace} />

          <div className="flex rounded-full border border-white/20 bg-white/10 p-1 text-sm backdrop-blur-xl" role="group" aria-label="Units">
            {[["metric", "°C"], ["imperial", "°F"]].map(([value, text]) => (
              <button
                key={value}
                onClick={() => setUnits(value)}
                aria-pressed={units === value}
                className={`rounded-full px-4 py-1.5 font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                  units === value ? "bg-white text-slate-900" : "text-white/80 hover:text-white"
                }`}
              >
                {text}
              </button>
            ))}
          </div>
        </header>

        <main className="mt-10">
          {error && (
            <div role="alert" className="mx-auto max-w-md animate-rise rounded-3xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-xl">
              <p className="font-display text-xl font-medium">Weather isn’t loading</p>
              <p className="mt-1 text-white/75">{error} Check your connection, then search again.</p>
            </div>
          )}

          {!data && loading && <Loader />}

          {data && (
            <div className={`space-y-6 transition-opacity duration-500 ${loading ? "opacity-50" : "opacity-100"}`}>
              <CurrentWeather place={place} data={data} units={units} />
              <HourlyForecast data={data} />
              <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
                <DailyForecast data={data} />
                <WeatherDetails data={data} units={units} />
              </div>
            </div>
          )}
        </main>

        <footer className="mt-12 text-center text-sm text-white/55">
          Weather data by{" "}
          <a href="https://open-meteo.com" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">
            Open-Meteo
          </a>
        </footer>
      </div>
    </div>
  );
}
