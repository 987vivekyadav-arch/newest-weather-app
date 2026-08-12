import React from "react";
import "./Weather.css";
import { useNavigate } from "react-router-dom";
import Forecast from "./Forecast"
function Weather({ input, setInput, weather, setWeather }) {

  React.useEffect(function(){
fetch(`https://api.openweathermap.org/data/2.5/weather?q=Kanpur&appid=99ac32d43256e641ae296c8621ae85b8&units=metric`)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setWeather(data);
      });

},[])
  

  function searchWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=99ac32d43256e641ae296c8621ae85b8&units=metric`)
      .then(function (response) {
        return response.json();
      })
      .then(function (data) {
        setWeather(data);
      });
  }

  const navigate = useNavigate();

  return (
    <div className="weatherPage">

      <h1 className="title">Search Weather</h1>

      <div className="searchBox">

        <input
          className="searchInput"
          type="text"
          placeholder="Search city..."
          value={input}
          onChange={function (event) {
            setInput(event.target.value);
          }}
        />

        <button
          className="searchBtn"
          onClick={function () {
            searchWeather(input);
            setInput("");
          }}
        >
          Search
        </button>

      </div>

      <h2 className="popularTitle">Popular Cities</h2>

      <div className="cityButtons">

        <button
          className="cityBtn"
          onClick={function () {
            searchWeather("Delhi");
          }}
        >
          Delhi
        </button>

        <button
          className="cityBtn"
          onClick={function () {
            searchWeather("Mumbai");
          }}
        >
          Mumbai
        </button>

        <button
          className="cityBtn"
          onClick={function () {
            searchWeather("Kanpur");
          }}
        >
          Kanpur
        </button>

        <button
          className="cityBtn"
          onClick={function () {
            searchWeather("Lucknow");
          }}
        >
          Lucknow
        </button>

      </div>

      <button
        className="backBtn"
        onClick={function () {
          navigate("/");
        }}
      >
        Get Back
      </button>

      <div className="weatherCard">

        <h2 className="cityName">{weather?.name}</h2>

    

        <h1 className="temperature">{weather?.main?.temp}°C</h1>

        <div className="details">


          <p>Feels Like : {weather?.main?.feels_like}°C</p>

          <p>Humidity : {weather?.main?.humidity}%</p>

          <p>Pressure : {weather?.main?.pressure} hPa</p>

          <p>Min Temp : {weather?.main?.temp_min}°C</p>

          <p>Max Temp : {weather?.main?.temp_max}°C</p>

          <p>Description : {weather?.weather?.[0]?.description}</p>

          <p>Weather : {weather?.weather?.[0]?.main}</p>

          <p>Wind : {weather?.wind?.speed} m/s</p>

          <p>Visibility : {weather?.visibility} m</p>

          <p>Country : {weather?.sys?.country}</p>

        </div><Forecast city={weather?.name}/>

      </div>

    </div>
  );
}

export default Weather;