function HourlyForecast({ list }) {
  return (
    <section className="hourly">
      <h3>Next 24 Hours</h3>
      <div className="hourly-row">
        {list.map((item) => {
          const icon = `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
          const time = new Date(item.dt * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
          return (
            <div className="hour-card" key={item.dt}>
              <p>{time}</p>
              <img src={icon} alt="" />
              <p>{Math.round(item.main.temp)}°</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HourlyForecast;
