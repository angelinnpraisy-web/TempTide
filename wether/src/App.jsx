import {useState} from "react";
import './App.css'
/* Images */
import clearIcon from "./assets/clear.png";
import cloudIcon from "./assets/cloudy.png";
import drizzleIcon from "./assets/drizzle.png";
import rainIcon from "./assets/rainy-day.png";
import snowIcon from "./assets/snow.png";
import thunderstormIcon from "./assets/thunderstorm.png";
import humidityIcon from "./assets/humit..png"
import windIcon from "./assets/wind.png";
import searchIcon from "./assets/search.png";
import search from "./assets/loupe.png";

const WeatherDetails = ({icon,temp,city,country,lat,log,humidity,wind}) =>{
  return ( 
    <>
    <div className="image">
      <img src={icon} alt="Image" />
    </div>
    <div className="temp">{temp}°C</div>
    <div className="location">{city}</div>
    <div className="country">{country}</div>
    <div className="cord">
      <div>
        <span className="lat">Latitude</span>
        <span>{lat}</span>
      </div>
      <div>
        <span className="log">Longitude</span>
        <span>{log}</span>
      </div>
    </div>
    <div className="humid">
    <div className="data-container">
      <div className="element">
        <img src={humidityIcon} alt="humidity" 
        className="humidityicon"></img>
        <div className="data">
          <div className="humidity-percent">{humidity} %</div>
          <div className="text">Humidity</div>
        </div>
      </div>
    </div>
    <div className="data-container">
      <div className="element">
        <img src={windIcon} alt="humidity" 
        className="windicon"></img>
        <div className="data">
          <div className="wind-percent">{wind} km/h</div>
          <div className="text">Humidity</div>
        </div>
      </div>
    </div>
    </div>
  </>
  )
}
function App() {
  const [icon,setIcon] = useState(snowIcon);
  const [temp,setTemp] = useState(0);
  const [city,setCity] = useState("Chennai");
  const [country,setCountry] = useState("IN");
  const [lat,setLat] = useState(0);
  const [log,setLog] = useState(0);
  const [humidity,setHumidity] = useState(0);
  const [wind,setWind] = useState(0);
  return (
    <div className="container">
      <div className="input-container">
        <input type="text"
        className="cityInput"
        placeholder="search city"/>
        <div className="search-icon">
          <img src={searchIcon}
          alt="Search" />
        </div>
        
      </div>
      <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log}
      humidity={humidity} wind={wind}/>

      <p className="copyright">
        Desinged by <a href="https://www.linkedin.com/in/angelin-praisyn/">Angelin Praisy N</a>
      </p>
    </div>
  )
}

export default App
