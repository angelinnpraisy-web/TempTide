import {useEffect, useState} from "react";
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
          <div className="text">Wind Speed</div>
        </div>
      </div>
    </div>
    </div>
  </>
  )
}

function App() {
  const apiKey = "b01b9f35c29072356bf259514cf9a827";
  const [text,setText] = useState("Chennai");
  const [icon,setIcon] = useState(snowIcon);
  const [temp,setTemp] = useState(0);
  const [city,setCity] = useState("Chennai");
  const [country,setCountry] = useState("IN");
  const [lat,setLat] = useState(0);
  const [log,setLog] = useState(0);
  const [humidity,setHumidity] = useState(0);
  const [wind,setWind] = useState(0);

  const [cityNotFound,setCityNotFound] = useState(false);
  const [loading,setLoading] = useState
(false);

const weatherIconMap = {
  "01d": clearIcon,
  "01n": clearIcon,

  "02d": cloudIcon,
  "02n": cloudIcon,

  "03d": drizzleIcon,
  "03n": drizzleIcon,

  "04d": drizzleIcon,
  "04n": drizzleIcon,

  "09d": rainIcon,
  "09n": rainIcon,

  "10d": rainIcon,
  "10n": rainIcon,

  "11d": thunderstormIcon,
  "11n": thunderstormIcon,

  "13d": snowIcon,
  "13n": snowIcon,

  "50d": cloudIcon,
  "50n": cloudIcon,
};


  const search = async ()=>{
  const cityName = text.trim();
  if (!cityName) return;

  setLoading(true);
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${apiKey}&units=metric`;
  try{
    const res = await fetch(url);
    const data = await res.json();
    if (data.cod === "404"){
      setCityNotFound(true);
      return;
    }
    if (!res.ok) throw new Error(data.message || "Unable to fetch weather data");
    setHumidity(data.main.humidity);
    setWind(data.wind.speed);
    setTemp(Math.floor(data.main.temp));
    setCity(data.name);
    setCountry(data.sys.country);
    setLat(data.coord.lat);
    setLog(data.coord.lon);
    const weatherIconCode = data.weather[0].icon;
    setIcon(weatherIconMap[weatherIconCode] || clearIcon);
    setCityNotFound(false);
  }catch(error){
    console.error("An error occurred:",error.message);
    setCityNotFound(true);
  }finally{
    setLoading(false);
  }
};
 const HandleCity = (e) =>{
  setText(e.target.value);
 };
 const Handlekeydown = (e) =>{
  if (e.key === "Enter") {
    search();
  }
 }
 useEffect(function () {
  search();
 }, []);

  return (
    <div className="container">
      <div className="input-container">
        <input type="text"
        className="cityInput"
        placeholder="search city" 
        onChange={HandleCity} onKeyDown={Handlekeydown}
        value={text}
        />
        <button className="search-icon" type="button" onClick={search} aria-label="Search weather">
          <img src={searchIcon}
          alt="Search" />
        </button>
        
      </div>
      {loading ? (
        <p className="status">Loading...</p>
      ) : cityNotFound ? (
        <p className="status">City not found</p>
      ) : (
        <WeatherDetails icon={icon} temp={temp} city={city} country={country} lat={lat} log={log}
        humidity={humidity} wind={wind}/>
      )}

      <p className="copyright">
        Desinged by <a href="https://www.linkedin.com/in/angelin-praisyn/">Angelin Praisy N</a>
      </p>
    </div>
  )
}

export default App
