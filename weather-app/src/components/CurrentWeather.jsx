function CurrentWeather({ data }) {
  if (!data) return null;

  return (
    <div className="current-weather">
      <h2>{data.name}</h2>
      <p className="temp">{Math.round(data.main.temp)}°C</p>
      <p className="condition">{data.weather[0].main}</p>
    </div>
  );
}

export default CurrentWeather;
