import InfoBox from "./InfoBox";

function WeatherCard({ weather }) {
  return (
    <div>
      <p className="loc">
        {weather.name}, {weather.sys.country}
      </p>

      <InfoBox
        title="Temperature"
        value={`${Math.round(weather.main.temp)}°C`}
      />

      <div className="infoGrid">
        <InfoBox
          title="Feels Like"
          value={`${Math.round(weather.main.feels_like)}°C`}
        />
        <InfoBox title="Wind Speed" value={`${weather.wind.speed} m/s`} />
        <InfoBox title="Pressure" value={`${weather.main.pressure} hPa`} />
        <InfoBox title="Humidity" value={`${weather.main.humidity}%`} />
      </div>
    </div>
  );
}

export default WeatherCard;
