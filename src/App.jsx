import { useState } from 'react'

import './App.css'

function App() {

  const [cityName, setCityName] = useState("")
  const [error, setError] = useState("")
  const [weather, setWeather] = useState(null)
  const [searchTime, setSearchTime] = useState("");

  const apiKey = import.meta.env.VITE_API_KEY;

  const getDetails = async () => {
    try {
      setError("");

      let response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      let data = await response.json();
      setWeather(data);

      // 👇 yaha time set kar
      const currentTime = new Date().toLocaleString("en-IN", {
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit"
      });

      setSearchTime(currentTime);

    } catch (error) {
      setWeather(null);
      setError(error.message);
    }
  };

  const refreshWeather = () => {
    if (cityName) {
      getDetails();
    }
  };
  return (
    <div className='App'>

      <div className='container'>
        <h1>Weather Application</h1>

        <input type="text" placeholder='Enter City Name'
          value={cityName}
          onChange={(e) => setCityName(e.target.value)}

        />

        <button onClick={getDetails}> Search</button>
        <button onClick={refreshWeather} className="refresh-btn">
          Refresh
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {weather && (
          <div className='weather-box'>
            <h2>{weather.name}</h2>
            <p> {searchTime}</p>
            <p>🌡 Temp: {weather.main.temp} °C</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>🌥 Condition: {weather.weather[0].description}</p>
          </div>
        )}

      </div>


    </div>
  )
}

export default App
