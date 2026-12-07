# Weather Master

Real-time weather for any city. Built with React, Vite and Tailwind CSS.
Data comes from the free [Open-Meteo](https://open-meteo.com) API – no API key needed.

## Run it

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Structure

```
src/
  App.jsx                    page layout + state wiring
  hooks/useWeather.js        fetching, units, saved city
  services/weatherApi.js     Open-Meteo geocoding + forecast calls
  utils/weatherCodes.js      weather code -> label, icon, sky colors
  components/
    AnimatedBackground.jsx   sky, rain, snow, stars, clouds, lightning
    SearchBar.jsx            live city suggestions + "use my location"
    CurrentWeather.jsx       big temperature and conditions
    HourlyForecast.jsx       next 24 hours
    DailyForecast.jsx        7-day forecast with range bars
    WeatherDetails.jsx       wind, humidity, UV, pressure, sunrise, sunset
    Loader.jsx               loading skeleton
```
