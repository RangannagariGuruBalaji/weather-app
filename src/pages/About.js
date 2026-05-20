function About() {

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        backgroundColor: "#f5f5f5",
        textAlign: "center"
      }}
    >

      <h1>About This Project</h1>

      <p
        style={{
          maxWidth: "700px",
          margin: "20px auto",
          fontSize: "18px",
          lineHeight: "30px"
        }}
      >
        This Weather App was built using ReactJS, JavaScript,
        HTML, CSS, and OpenWeather API.

        The application fetches real-time weather data
        for different cities and displays temperature,
        humidity, wind speed, and weather conditions.

        It also includes responsive design,
        dynamic backgrounds, React Router navigation,
        and API integration.
      </p>

    </div>
  );
}

export default About;