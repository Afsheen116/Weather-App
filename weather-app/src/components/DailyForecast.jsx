function DailyForecast({ list }) {
  // pick one item per day (12:00)
  const daily = list.filter((i) => i.dt_txt.includes("12:00:00"));

  return (
    <section className="daily">
      <h3>7-Day Forecast</h3>
      {daily.map((item) => {
        const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
        const day = new Date(item.dt * 1000).toLocaleDateString([], {
          weekday: "short",
        });
        return (
          <div className="day-row" key={item.dt}>
            <span>{day}</span>
            <img src={icon} alt="" />
            <span>{Math.round(item.main.temp)}°</span>
            <span>{item.weather[0].main}</span>
          </div>
        );
      })}
    </section>
  );
}

export default DailyForecast;
