import { useState } from "react";

function Home() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const cities = [

   // Hyderabad Areas
"Gachibowli",
"Kukatpally",
"Madhapur",
"Hitech City",
"Kondapur",
"Miyapur",
"Ameerpet",
"Begumpet",
"Secunderabad",
"Jubilee Hills",
"Banjara Hills",
"Manikonda",
"Dilsukhnagar",
"LB Nagar",
"Uppal",
"Mehdipatnam",
"Tolichowki",
"Shamshabad",
"Charminar",
"Abids",
"Kompally",
"Nagole",
"Nallakunta",
"Tarnaka",
"ECIL",
"KPHB",
"Chandanagar",
"Patancheru",
"Attapur",
"Narsingi",
"Kothapet",
"Somajiguda",
"Masab Tank",
"Moosapet",
"SR Nagar",
"Panjagutta",
"Film Nagar",
"Yousufguda",
"Hafeezpet",
"Alwal",
"Boduppal",
"Beeramguda",
"Bachupally",
"Pragathi Nagar",
"Suchitra",
"Malkajgiri",
"Medchal",
"Shamirpet",
"Keesara",
"Hayathnagar",
"Vanasthalipuram"
  ];

  const apiKey = "8b41f79be09d9f693d46e9a283546f97";

  const filteredCities = cities.filter((item) =>
    item.toLowerCase().includes(city.toLowerCase()) &&
    city !== ""
  );

  const getWeather = async () => {

    if (city.trim() === "") {
      return;
    }

    try {

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );

      const data = await response.json();

      setWeather(data);

      // Clear input after search
      setCity("");

    } catch (error) {

      console.log(error);

    }
  };

  const getCurrentLocationWeather = () => {

    navigator.geolocation.getCurrentPosition(

      async (position) => {

        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        try {

          const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`
          );

          const data = await response.json();

          setWeather(data);

        } catch (error) {

          console.log(error);

        }

      },

      (error) => {
        console.log(error);
      },

      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }

    );
  };

  const getBackgroundColor = () => {

    if (darkMode) {
      return "linear-gradient(135deg, #141e30, #243b55)";
    }

    if (!weather || !weather.weather) {
      return "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    }

    const condition = weather?.weather?.[0]?.main;

    switch (condition) {

      case "Clear":
        return "linear-gradient(135deg, #4facfe, #00f2fe)";

      case "Clouds":
        return "linear-gradient(135deg, #d7d2cc, #304352)";

      case "Rain":
        return "linear-gradient(135deg, #616161, #9bc5c3)";

      case "Thunderstorm":
        return "linear-gradient(135deg, #232526, #414345)";

      case "Snow":
        return "linear-gradient(135deg, #e6e9f0, #eef1f5)";

      default:
        return "linear-gradient(135deg, #74ebd5, #ACB6E5)";
    }
  };

  return (
    <div
      style={{
        background: getBackgroundColor(),
        minHeight: "100vh",
        padding: "30px",
        transition: "0.5s"
      }}
    >

      <div
        style={{
          maxWidth: "450px",
          margin: "auto",
          background: darkMode
            ? "rgba(0, 0, 0, 0.4)"
            : "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(12px)",
          padding: "30px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.2)"
        }}
      >

        <button
          onClick={() => setDarkMode(!darkMode)}
          style={{
            padding: "10px 18px",
            border: "none",
            borderRadius: "8px",
            marginBottom: "20px",
            background: darkMode
              ? "linear-gradient(135deg, #f7971e, #ffd200)"
              : "linear-gradient(135deg, #141e30, #243b55)",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

        <h1
          style={{
            color: "white",
            marginBottom: "20px"
          }}
        >
          Weather App
        </h1>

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
            padding: "12px",
            width: "85%",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            fontSize: "16px"
          }}
        />

        <div style={{ marginTop: "20px" }}>

          {filteredCities.length > 0 && (
            <div
              style={{
                background: "white",
                color: "black",
                width: "85%",
                margin: "auto",
                borderRadius: "8px",
                marginTop: "5px",
                textAlign: "left",
                overflow: "hidden"
              }}
            >

              {filteredCities.map((item, index) => (

                <div
                  key={index}
                  onClick={() => {
                    setCity(item);
                  }}
                  style={{
                    padding: "10px",
                    cursor: "pointer",
                    borderBottom: "1px solid #ddd"
                  }}
                >
                  🔍 {item}
                </div>

              ))}

            </div>
          )}

        </div>

        <button
          onClick={getCurrentLocationWeather}
          style={{
            marginTop: "20px",
            marginBottom: "15px",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            background: "linear-gradient(135deg, #43cea2, #185a9d)",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)"
          }}
        >
          📍 Use My Location
        </button>

        <br />

        <button
          onClick={getWeather}
          style={{
            padding: "12px 25px",
            cursor: "pointer",
            background: "linear-gradient(135deg, #ff9966, #ff5e62)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            boxShadow: "0px 4px 10px rgba(0,0,0,0.2)"
          }}
        >
          Search
        </button>

        {weather && weather.weather && (
          <div
            style={{
              marginTop: "20px",
              color: "white"
            }}
          >

            <h2>{weather.name}</h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <p>
              🌤 Weather: {weather.weather[0].description}
            </p>

            <p>
              🌡 Temperature: {weather.main.temp}°C
            </p>

            <p>
              💧 Humidity: {weather.main.humidity}%
            </p>

            <p>
              🌬 Wind Speed: {weather.wind.speed} km/h
            </p>

          </div>
        )}

      </div>

    </div>
  );
}

export default Home;