import { useEffect, useState } from "react";
import { fetchWeather } from "../services/weatherApi.js";

const DEFAULT_PLACE = {
  name: "Mumbai",
  region: "Maharashtra, India",
  latitude: 19.07,
  longitude: 72.88,
};

function loadSavedPlace() {
  try {
    return JSON.parse(localStorage.getItem("wm:place")) || DEFAULT_PLACE;
  } catch {
    return DEFAULT_PLACE;
  }
}

export function useWeather() {
  const [place, setPlace] = useState(loadSavedPlace);
  const [units, setUnits] = useState("metric");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetchWeather(place, units, controller.signal)
      .then((json) => {
        setData(json);
        try {
          localStorage.setItem("wm:place", JSON.stringify(place));
        } catch {
          /* storage unavailable – ignore */
        }
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [place, units]);

  return { place, setPlace, units, setUnits, data, loading, error };
}
