import React from "react";
import "./Home.css";
import {useNavigate}from "react-router-dom"

function Home(input, setInput, weather, setWeather) {
const navigate=useNavigate();




  return (
    <div className="home">
      <div className="content">

      <h2 className="logo">☁️ Weather App</h2>

      <h1 className="heading"    >Weather Companion</h1>

      <p  className="subtitle"    >Real-Time Forecast for Any City</p>

      <p className="icon">⛅</p>

      <h1 className="temp">32°C</h1>

      <h2 className="description"     >Clear Sky</h2>

      <p className="location"      >📍 New Delhi, India</p>

      <button className="startBtn"
      onClick={function(){
        navigate("/weather")
      }}
      
      >Get Started</button>
</div>
    </div>
  );
}

export default Home;