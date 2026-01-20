import SearchBar from "./components/SearchBar";
import CurrentWeather from "./components/CurrentWeather";
import "./styles/weather.css";

function App() {
  return (
    <div className="app">
      <h1>Weather App</h1>

      <SearchBar onSearch={(city) => console.log(city)} />

      <CurrentWeather data={null} />
    </div>
  );
}

export default App;
