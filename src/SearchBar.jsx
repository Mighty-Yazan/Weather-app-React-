function SearchBar({ city, setCity, fetchWeather }) {
  return (
    <div className="searchBar">
      <input
        type="text"
        placeholder="Enter city name..."
        autoFocus
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Search</button>
    </div>
  );
}

export default SearchBar;
