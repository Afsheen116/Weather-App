import { useState } from "react";
import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import HourlyForecast from "./components/HourlyForecast";
import DailyForecast from "./components/DailyForecast";
import Loader from "./components/Loader";
import { getCurrentWeather, getForecast } from "./services/weatherService";
import "./styles/weather.css";

function App() {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (city) => {
    try {
      setError("");
      const [cw, fc] = await Promise.all([
        getCurrentWeather(city),
        getForecast(city),
      ]);
      setCurrent(cw);
      setForecast(fc);
    } catch (e) {
      setCurrent(null);
      setForecast(null);
      setError("Unable to fetch weather. Try another city.");
    }finally {
      setLoading(false);
    }
  };

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <header className="app-header">
        <div className="header-row">
          <h1>Weather App</h1>
          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <SearchBar onSearch={handleSearch} loading={loading} />
        {error && <p className="error">{error}</p>}
      </header>

      <main className="dashboard">
        {loading && <Loader />}
        <CurrentWeather data={current} />
        {forecast && !loading && (
          <>
            <HourlyForecast list={forecast.list.slice(0, 8)} />
            <DailyForecast list={forecast.list} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;