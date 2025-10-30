import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import SearchBar from "./SearchBar";
import WeatherCard from "./WeatherCard";

const myApiKey = "6838ef3385ca9462286ba7bc467a6653";

function App() {
  const [city, setCity] = useState();
  const [weather, setWeather] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);

  const fetchCityWeather = async () => {
    if (!city) {
      setWeather();
      setError("Please Enter a city name!");
      return;
    }

    try {
      setError();
      setLoading(true);
      const res = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: { q: city, appid: myApiKey, units: "metric" },
        }
      );
      setWeather(res.data);
    } catch (err) {
      setWeather(null);
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <SearchBar
        city={city}
        setCity={setCity}
        fetchWeather={fetchCityWeather}
      />
      {error && <p className="error">{error}</p>}
      {loading && <div className="spinner"></div>}
      {weather && !loading && <WeatherCard weather={weather} />}
    </div>
  );
}

export default App;
