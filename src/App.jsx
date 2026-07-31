import React from "react";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import {Routes,Route} from "react-router-dom"
function App() {
const[input,setInput]=React.useState("");
const[weather,setWeather]= React.useState("null")

  return (

    <Routes>
    
  <Route path="/" 
  element= {<Home />}  />
   <Route path="/weather"  
   element={<Weather
   input={input}
   setInput={setInput}
   weather={weather}
   setWeather={setWeather}
   />} />
    
    </Routes>
  );
}

export default App;
