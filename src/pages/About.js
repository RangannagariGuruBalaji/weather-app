function About() {

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >

      <div
        style={{
          background: "rgba(255,255,255,0.2)",
          backdropFilter: "blur(12px)",
          padding: "40px",
          borderRadius: "20px",
          color: "white",
          textAlign: "center",
          maxWidth: "600px",
          boxShadow: "0px 8px 25px rgba(0,0,0,0.2)"
        }}
      >

        <h1>About Weather App</h1>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px",
            lineHeight: "1.8"
          }}
        >
          This advanced React Weather Application provides
          real-time weather information, current location weather,
          auto suggestions, dark/light mode, and modern responsive UI.
        </p>

        <p
          style={{
            marginTop: "20px",
            fontWeight: "bold"
          }}
        >
          Designed & Developed with ReactJS by R. Guru Balaji
        </p>

      </div>

    </div>
  );
}

export default About;