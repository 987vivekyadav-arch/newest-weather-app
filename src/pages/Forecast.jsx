import React, { useState, useEffect } from "react";
import "./Forecast.css";

function Forecast({ city }) {

  const [forecast, setForecast] = useState([]);

  useEffect(function () {

    if (!city) return;

    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=99ac32d43256e641ae296c8621ae85b8&units=metric`)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setForecast(data.list);
      });

  }, [city]);

  return (
    <div className="forecast">

      <h2 className="forecastTitle">Today's Forecast</h2>

      <div className="forecastRow">

        {forecast.slice(0, 5).map(function (item) {
          return (
            <div className="forecastBox" key={item.dt}>

              <p className="forecastTime">
                {item.dt_txt}
              </p>

              <img
                className="forecastIcon"
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt="Weather Icon"
              />

              <p className="forecastTemp">
                {item.main.temp}°C
              </p>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Forecast;