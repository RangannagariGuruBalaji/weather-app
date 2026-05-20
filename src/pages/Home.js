import { useState } from "react";

function Home() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "8b41f79be09d9f693d46e9a283546f97";

  const getWeather = async () => {

    if (city.trim() === "") {
      setError("Please enter city name");
      setWeather(null);
      return;
    }

    setLoading(true);

    try {

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
        setError("");
      } else {
        setWeather(null);
        setError("City not found. Check spelling.");
      }

    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  const getBackgroundColor = () => {

    if (!weather) {
      return "lightblue";
    }

    const condition = weather.weather[0].main;

    switch (condition) {

      case "Clear":
        return "#4facfe";

      case "Clouds":
        return "#bdc3c7";

      case "Rain":
        return "#616161";

      case "Thunderstorm":
        return "#2c3e50";

      case "Snow":
        return "#e6e9f0";

      default:
        return "lightblue";
    }
  };

  return (
    <div
      style={{
        backgroundColor: getBackgroundColor(),
        minHeight: "90vh",
        padding: "30px",
        paddingTop: "30px"
      }}
    >

      <div
        style={{
          maxWidth: "400px",
          margin: "auto",
          backgroundColor: "white",
          padding: "20px",
          borderRadius: "10px",
          textAlign: "center"
        }}
      >

        <h1>Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              getWeather();
            }
          }}
          style={{
            padding: "10px",
            width: "80%",
            marginBottom: "10px"
          }}
        />

        <br />

        <button
          onClick={getWeather}
          style={{
            padding: "10px 20px",
            cursor: "pointer"
          }}
        >
          Search
        </button>

        {loading && <p>Loading...</p>}

        {error && <p>{error}</p>}

        {weather && (
          <div>

            <h2>{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <p>
              Weather: {weather.weather[0].description}
            </p>

            <p>
              Temperature: {weather.main.temp}°C
            </p>

            <p>
              Humidity: {weather.main.humidity}%
            </p>

            <p>
              Wind Speed: {weather.wind.speed} km/h
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default Home;