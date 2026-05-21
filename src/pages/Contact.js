function Contact() {

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #11998e, #38ef7d)",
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

        <h1>Contact</h1>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px"
          }}
        >
          📧 Email: rgurubalaji3@gmail.com
        </p>

        <p
          style={{
            marginTop: "10px",
            fontSize: "18px"
          }}
        >
          📱 Phone: +91 8179183079
        </p>

        <p
          style={{
            marginTop: "10px",
            fontSize: "18px"
          }}
        >
          📍 Andhra Pradesh, India
        </p>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px"
          }}
        >
          💼 LinkedIn:
        </p>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Visit LinkedIn Profile
        </a>

        <p
          style={{
            marginTop: "20px",
            fontSize: "18px"
          }}
        >
          💻 GitHub:
        </p>

        <a
          href="https://github.com/RangannagariGuruBalaji"
          target="_blank"
          rel="noreferrer"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Visit GitHub Profile
        </a>

        <p
          style={{
            marginTop: "30px",
            fontWeight: "bold",
            fontSize: "18px"
          }}
        >
          Let’s connect and build amazing projects 🚀
        </p>

      </div>

    </div>
  );
}

export default Contact;