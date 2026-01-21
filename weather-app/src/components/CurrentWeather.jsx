function cap(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
function CurrentWeather({ data }) {
  if (!data) return null;
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-left">
        <h2>{data.name}</h2>
        <p className="temp">{Math.round(data.main.temp)}°C</p>
        <p className="condition">{data.weather[0].description}</p>
      </div>

      <div className="weather-right">
        <img
          src={iconUrl}
          alt="weather icon"
        />
      </div>
    </div>
  );
}

export default CurrentWeather;