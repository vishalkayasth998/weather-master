import { useEffect, useRef, useState } from "react";
import { searchLocations } from "../services/weatherApi.js";

export default function SearchBar({ onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [searched, setSearched] = useState(false);
  const [geoError, setGeoError] = useState("");
  const boxRef = useRef(null);

  // Debounced search as the person types
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setBusy(true);
      try {
        setResults(await searchLocations(q, controller.signal));
        setSearched(true);
        setOpen(true);
      } catch (err) {
        if (err.name !== "AbortError") setResults([]);
      } finally {
        setBusy(false);
      }
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Close the list when clicking outside
  useEffect(() => {
    const close = (e) => boxRef.current && !boxRef.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const choose = (place) => {
    onSelect(place);
    setQuery("");
    setResults([]);
    setOpen(false);
    setSearched(false);
  };

  const locate = () => {
    setGeoError("");
    if (!navigator.geolocation) return setGeoError("Location isn’t supported in this browser.");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        choose({
          name: "My location",
          region: `${coords.latitude.toFixed(2)}, ${coords.longitude.toFixed(2)}`,
          latitude: coords.latitude,
          longitude: coords.longitude,
        }),
      () => setGeoError("Allow location access to use this button.")
    );
  };

  return (
    <div ref={boxRef} className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-5 pr-1.5 shadow-lg shadow-black/10 backdrop-blur-xl transition focus-within:border-white/50 focus-within:bg-white/15">
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-white/70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) choose(results[0]);
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder="Search a city, e.g. Pune or Tokyo"
          aria-label="Search for a city"
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-white placeholder-white/55 outline-none"
        />
        {busy && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />}
        <button
          onClick={locate}
          title="Use my location"
          aria-label="Use my location"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 transition hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            <circle cx="12" cy="12" r="7" />
          </svg>
        </button>
      </div>

      {geoError && <p className="mt-2 pl-5 text-sm text-white/80">{geoError}</p>}

      {open && (results.length > 0 || searched) && (
        <ul className="absolute z-20 mt-2 w-full origin-top animate-rise overflow-hidden rounded-3xl border border-white/20 bg-slate-900/80 p-1.5 shadow-2xl backdrop-blur-2xl">
          {results.length === 0 ? (
            <li className="px-4 py-3 text-sm text-white/70">No city found. Check the spelling and try again.</li>
          ) : (
            results.map((r) => (
              <li key={r.id}>
                <button
                  onClick={() => choose(r)}
                  className="flex w-full flex-col rounded-2xl px-4 py-2.5 text-left transition hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                >
                  <span className="font-medium">{r.name}</span>
                  <span className="text-sm text-white/60">{r.region}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  );
}
